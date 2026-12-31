# GoTruckFinder news sanitizer regression tests

This harness uses five exact `site_content.body` fixtures exported read-only from production D1 (`content_type = 'news'`). It runs locally under Wrangler/workerd only.

## Run locally

From this directory, with Wrangler available in the repository:

```powershell
npx.cmd wrangler dev --config wrangler.news-sanitizer.test.jsonc --local
```

Then open `http://127.0.0.1:8787/run-tests`.

## Isolation guarantees

- No D1, R2, KV, secrets, routes, custom domains, or production bindings are configured.
- Do not deploy this worker. Do not merge this test branch into `main` as part of this regression task.
- Fixtures are source snapshots. Do not manually edit article bodies; regenerate them from a read-only D1 export if they need updating.

## Assertions

Each article checks source length, non-empty sanitized output, image URL count/order and image-host policy. Article-specific checks cover Markdown text, rich HTML, editor-style removal, image-first content, headings/lists, and removal of Angular/Gemini wrapper markup.
