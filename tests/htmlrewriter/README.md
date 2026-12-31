# Isolated HTMLRewriter workerd tests

This test harness is intentionally separate from the production Worker.

- Config: `wrangler.htmlrewriter.test.jsonc`
- Entry: `tests/htmlrewriter/worker.js`
- No D1, R2, KV, secrets, routes, or custom domains are bound.
- It is intended for local `wrangler dev` only; do not deploy it.

Run from the repository root:

```powershell
npx.cmd wrangler dev --config wrangler.htmlrewriter.test.jsonc
```

Then request `GET /run-tests` from the local address printed by Wrangler.

The harness tests HTMLRewriter parser and handler behavior with synthetic fixtures.
It does not yet constitute a production-ready sanitizer or a complete regression test
against all five production article bodies. In particular, Markdown conversion and
the full ID 2/3/5/8/12 bodies require separate fixture-driven assertions.
