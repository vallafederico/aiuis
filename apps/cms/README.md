# cms (aiuis instance)

This directory is the **aiuis instance** of the agent-first CMS: `wrangler.jsonc`, Cloudflare resource ids, and secrets (`.dev.vars`). Worker source lives in the sibling `content-agent` repo as `@agentcms/cms`.

```bash
pnpm --filter cms dev
pnpm --filter cms migrate:local
pnpm --filter cms seed
pnpm --filter cms bootstrap-admin
pnpm --filter cms deploy
```

Do not edit CMS internals here. Change the package in `../../content-agent/packages/cms`.
