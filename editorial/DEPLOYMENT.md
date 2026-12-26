# Working and release checks

Use Node 24 from the project root. Regenerate with npm run editorial:index after site edits and inspect the diff. Run npm run editorial:check and npm run editorial:test. The catalog reads the sitemap and site metadata directly. Never hand-edit the generated index.

## Private review

Use a private working copy outside the web server and deployment context. The git ignore rule is a convenience, not access control. Never serve a workspace holding private inputs. Keep the existing X Article mirror and its ledger separate.

- Supply .editorial-private/posts.json from an authorized export. See scripts/editorial/review.test.mjs for the fields. Require complete UTC coverage for the preceding 24 hours, string IDs, verified public visibility and own text. Never infer missing visibility. Only mark complete after checking pagination.
- Run npm run --silent editorial:scan and keep output private. The scanner reads local files only. It never writes the ledger, publishes or schedules anything. Inspect ignored counts and review each thread. After successful processing, save nextSeen as .editorial-private/seen.json (array of string IDs) using atomic replacement. Keep the prior ledger on failure.
- Use one plain JSON file per draft in .editorial-private/drafts named after its slug. The test fixture shows the schema. NEW needs null target. UPDATE needs a known path. Run npm run editorial:drafts for overlap suggestions. No draft is imported by the application. Review sources, links, duplication and rights by hand before adapting approved text to the site's content model.

## Integration

Bring current development changes into each working branch before submitting a focused diff for review against codex/development. Integrate approved changes one at a time, repeat overlap checks and reconcile any main changes. Avoid duplicate CI runs on frequent tiny pushes. Git deployments for codex/** and grok/** are disabled in vercel.json. Check actual provider activity before relying on savings. Manual deployments and other branches are separate.

Before a release, use a clean checkout, npm ci, npm run typecheck, npm test, node --test src/lib/**/*.test.ts and npm run build with no production credentials or DATABASE_URL. Build can migrate a configured database. Verify affected routes, sitemap, canonicals, cross-links, redirects, mobile and assets. Only after owner approval merge the batch to main. Check production on goldsilverhq.com, including its canonical host, and inspect deployment status. If broken, halt releases and propose reverting the specific release via a reviewed commit. Preserve unrelated work.
