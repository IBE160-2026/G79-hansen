/* Real browser/app routes; synthetic Auth and email, injected server clock. */
const assert = require('node:assert/strict');
const {spawn} = require('node:child_process');
const fs = require('node:fs/promises');
const path = require('node:path');
const net = require('node:net');
const {chromium} = require('playwright');
const root = path.resolve(__dirname, '..');
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
const checks = [], pageErrors = [], externalRequests = [];
async function check(name, action) { await action(); checks.push(name); console.log('PASS ' + name); }
async function main() {
  let server, browser, output = '';
  try {
    const listener = net.createServer();
    await new Promise(resolve => listener.listen(0, '127.0.0.1', resolve));
    const port = listener.address().port; await new Promise(resolve => listener.close(resolve));
    const base = `http://127.0.0.1:${port}`;
    server = spawn(path.join(root, '.venv', process.platform === 'win32' ? 'Scripts/python.exe' : 'bin/python'),
      ['-m', 'uvicorn', 'auth_links_browser_app:app', '--app-dir', 'tests', '--host', '127.0.0.1', '--port', String(port)],
      {cwd: root, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'], env: {...process.env, AUTH_TEST_ORIGIN: base}});
    server.stdout.on('data', data => output += data); server.stderr.on('data', data => output += data);
    let ready = false;
    for (let i = 0; i < 100; i++) {
      try { if ((await fetch(base + '/health')).ok) { ready = true; break; } } catch {}
      if (server.exitCode !== null) throw Error(output); await pause(100);
    }
    assert(ready, 'local fixture starts');
    if (process.env.DEMO_BROWSER_CHANNEL) browser = await chromium.launch({channel: process.env.DEMO_BROWSER_CHANNEL});
    else { try { browser = await chromium.launch(); } catch { browser = await chromium.launch({channel: 'msedge'}); } }
    async function newContext() {
      const context = await browser.newContext();
      await context.route('**/*', route => {
        if (new URL(route.request().url()).origin !== base) {
          externalRequests.push(route.request().url()); return route.abort();
        }
        return route.continue();
      });
      const page = await context.newPage(); page.on('pageerror', error => pageErrors.push(error.message));
      await page.goto(base + '/account'); await page.locator('#account-forms').waitFor({state: 'visible'});
      return {context, page};
    }
    const first = await newContext(), second = await newContext();
    const page = first.page, other = second.page;
    const metrics = async () => (await first.context.request.get(base + '/__test/link-metrics')).json();
    const status = async context => (await context.request.get(base + '/api/v1/auth/status')).json();
    async function issue(kind) {
      await page.goto(base + '/account'); await page.locator('#account-forms').waitFor({state: 'visible'});
      await page.locator(`#${kind}-email`).fill('links@example.test');
      if (kind === 'signup') await page.locator('#signup-password').fill('BROWSER_PRIVATE_PASSWORD');
      const endpoint = kind === 'signup' ? '/signup' : '/recovery/request';
      const pending = page.waitForResponse(r => r.url() === base + '/api/v1/auth' + endpoint && r.request().method() === 'POST');
      await page.locator(`#${kind}-form button`).click();
      assert.equal((await pending).status(), 200);
      await page.waitForFunction(kind => !document.querySelector(`#${kind}-form button`).disabled, kind);
      const links = await (await first.context.request.get(base + '/__test/links')).json();
      return links.at(-1).url;
    }
    async function reject(current, url) {
      await current.page.goto(url); await current.page.locator('#account-error').waitFor({state: 'visible'});
      const state = await status(current.context);
      assert.equal(state.authenticated, false); assert.equal(state.recoveryAvailable, false);
      assert.equal(await current.page.locator('#account-recovery').isVisible(), false);
      assert.equal(await current.page.locator('#account-signed-in').isVisible(), false);
    }
    async function advance(seconds) {
      assert.equal((await first.context.request.post(base + '/__test/advance-link-clock', {data: {seconds}})).status(), 200);
    }
    async function logoutRecovery() {
      await page.locator('#account-recovery [data-account-logout]').click(); await page.locator('#account-forms').waitFor({state: 'visible'});
      const state = await status(first.context); assert.equal(state.authenticated, false); assert.equal(state.recoveryAvailable, false);
    }
    let recovery;
    await check('unused recovery callback in another bound browser is rejected before exchange', async () => {
      recovery = await issue('recovery'); const before = await metrics();
      await reject(second, recovery); assert.equal((await metrics()).exchangeCalls, before.exchangeCalls);
    });
    await check('original browser can still use that recovery callback without a password write', async () => {
      const before = await metrics(); await page.goto(recovery);
      await page.locator('#account-recovery').waitFor({state: 'visible'});
      const state = await status(first.context);
      assert.equal(state.authenticated, false); assert.equal(state.recoveryAvailable, true);
      assert.equal((await metrics()).exchangeCalls, before.exchangeCalls + 1);
      assert.equal((await metrics()).passwordUpdates, 0);
    });
    await check('used recovery callback cannot recreate access after restricted logout', async () => {
      await logoutRecovery(); const before = await metrics();
      await reject(first, recovery); assert.equal((await metrics()).exchangeCalls, before.exchangeCalls);
    });
    await check('unused recovery callback remains valid at 599 seconds of server time', async () => {
      const link = await issue('recovery'); await advance(599); await page.goto(link);
      await page.locator('#account-recovery').waitFor({state: 'visible'}); await logoutRecovery();
    });
    await check('unused recovery callback expires exactly at 600 seconds before exchange', async () => {
      const link = await issue('recovery'); const before = await metrics(); await advance(600);
      await reject(first, link); assert.equal((await metrics()).exchangeCalls, before.exchangeCalls);
    });
    await check('overlapping recovery attempts keep distinct states and concurrent callback consumes once', async () => {
      const a = await issue('recovery'), b = await issue('recovery'); assert.notEqual(a, b);
      const before = await metrics();
      const replies = await Promise.all([first.context.request.get(a, {maxRedirects: 0}), first.context.request.get(a, {maxRedirects: 0})]);
      assert.deepEqual(replies.map(r => r.headers().location).sort(), ['/account?recovery=invalid', '/account?recovery=success']);
      assert.equal((await metrics()).exchangeCalls, before.exchangeCalls + 1);
      await page.goto(b); await page.locator('#account-recovery').waitFor({state: 'visible'});
      assert.equal((await metrics()).exchangeCalls, before.exchangeCalls + 2); await logoutRecovery();
    });
    let signup;
    await check('unused confirmation callback is rejected in another bound browser before exchange', async () => {
      signup = await issue('signup'); const before = await metrics(); await reject(second, signup);
      assert.equal((await metrics()).exchangeCalls, before.exchangeCalls);
    });
    await check('unused confirmation callback expires at 600 seconds before exchange', async () => {
      const before = await metrics(); await advance(600); await reject(first, signup);
      assert.equal((await metrics()).exchangeCalls, before.exchangeCalls);
    });
    await check('zero password writes, external browser requests and browser script errors', async () => {
      assert.equal((await metrics()).passwordUpdates, 0); assert.deepEqual(externalRequests, []); assert.deepEqual(pageErrors, []);
    });
    const folder = path.join(root, 'test-results'); await fs.mkdir(folder, {recursive: true});
    await fs.writeFile(path.join(folder, 'auth-links-playwright-result.json'), JSON.stringify({checks,
      browser: browser.version(), serverClockAdvanceSeconds: 1799,
      syntheticProvider: true, realEmails: 0, passwordUpdates: 0, externalBrowserRequests: 0, pageErrors}, null, 2));
    console.log(`${checks.length} auth-link browser scenarios passed (synthetic provider; controlled server clock)`);
  } finally {
    if (browser) await browser.close();
    if (server) server.kill();
  }
}
main().catch(error => {console.error(error); process.exitCode = 1;});
