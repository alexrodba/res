---
paths:
  - ".github/**"
  - "package.json"
  - ".nvmrc"
  - "mise.toml"
---

# Workflow rules

- `deploy.yml` publishes `dist/` on every push to `main`. Do not change what it builds or uploads without the owner's approval, and never trigger a workflow by hand.
- `ci.yml` runs on pull requests, never publishes and needs no secrets.
- Workflows call `package.json` scripts, never mise. A mise task wraps the same script.
- Every workflow reads the Node version from `.nvmrc`. It is an exact version: bump it there and nowhere else.
- `package.json` overrides `@astrojs/astro2tsx` to 0.1.5 because 0.1.6 makes `astro check` crash. To remove the override, check first that `mise run typecheck` works without it.
