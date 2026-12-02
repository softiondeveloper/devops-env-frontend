# devops-env-frontend

Sandbox web app (Next.js) for the Vault self-service env delivery test (pattern 3, Vercel project `vault-sync-sandbox`).

The page lists the **names** of a few expected environment variables and whether each is set. It never renders a value.
`/api/env` returns the same as JSON.

Public repository: nothing secret lives here. Variable values come from Vault through the sync, never from this repo
(no `.env` files are committed; `.gitignore` blocks them).

## Where the values come from

| Git branch | Vault path | Vercel |
|---|---|---|
| `dev` | `BALTO/dev/frontend/devops-env-frontend/vault-sync-sandbox` | Preview, every branch |
| `<feature>` | `BALTO/dev/<feature>/frontend/devops-env-frontend/vault-sync-sandbox` | Preview of branch `<feature>` only (overrides the `dev` values of the same name) |

Expected names: see `lib/check.js`. After changing a value in Vault, redeploy (push, or "Redeploy" in Vercel): a running
deployment never changes by itself.

## Local

```
npm ci
npm run dev
```
