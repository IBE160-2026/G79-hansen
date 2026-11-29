"""Loopback-only auth-link test fixture. Never imported by application code.

The injected registry clock advances pending-link expiry without changing the
Windows clock, production settings, email admission state or provider tokens.
"""

import time

from fastapi import Body

from auth_browser_app import app, adapter

_now = [time.time()]
app.state.auth_registry.clock = lambda: _now[0]
_exchange = adapter.exchange
_exchange_calls = 0


def counted_exchange(code, pending):
    global _exchange_calls
    _exchange_calls += 1
    return _exchange(code, pending)


adapter.exchange = counted_exchange


@app.post('/__test/advance-link-clock')
def advance_link_clock(seconds: int = Body(ge=0, le=3600, embed=True)):
    _now[0] += seconds
    return {'advancedSeconds': seconds}


@app.get('/__test/link-metrics')
def link_metrics():
    return {'exchangeCalls': _exchange_calls, 'passwordUpdates': len(adapter.updates)}
