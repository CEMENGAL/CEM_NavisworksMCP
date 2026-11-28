---
title: "CEMENGAL/CEM_Workspace#12: the MCP names follow the repo; here, navisworks becomes cem-navisworksmcp-local"
type: source
updated: 2026-11-28
sources: [https://github.com/CEMENGAL/CEM_Workspace/issues/12, .mcp.json, .claude/settings.local.json, MCP_Client/server/index.js, MCP_Client/manifest.json, MCP_Client/server/package.json, MCP_Client/server/tests/mcp-names.test.mjs]
related: [../../modules/node-client.md, ../../workflows/connect-an-agent.md, ../../decisions/0006-renamed-and-hosted-by-cem-ribbonui.md, ../commits/2026-11.md]
tags: [issue, mcp, naming, cross-repo]
---

# CEMENGAL/CEM_Workspace#12

**Issue:** https://github.com/CEMENGAL/CEM_Workspace/issues/12, the workspace-wide rename of the Cemengal MCP
names, recorded as root decision 0050 point 8. The architect dispatched each repo its own part; this is this
repo's.

## What was asked
The user, 2026-11-28: «MCPs are named as repos and agents and only include -local where point to localhost
instead of production...but no "cem" oonly», and, on renaming them all, «All of them, perhaps even that helps
to ease automatic generation of mcp tool in root». So each MCP is `cem-<its repo, lowercase>`, with `-local`
while it points to the user's computer; the plain name is kept for a production version (as CEM_API's
`cem-api` and `cem-api-local`).

## What was done
- **The entry** `navisworks` becomes `cem-navisworksmcp-local`: the `.mcp.json` key, the tracked
  `.claude/settings.local.json` (`enabledMcpjsonServers`), and in [connect an agent](../../workflows/connect-an-agent.md)
  the Claude Desktop config entry and the `claude mcp add` line. No tracked permission named `mcp__navisworks__…`.
- **The server's own name** `cem-navis-aimodeler` becomes `cem-navisworksmcp`, with no `-local`: `serverInfo` in
  `MCP_Client/server/index.js`, the `.dxt` manifest name and the npm package name, which
  [0006](../../decisions/0006-renamed-and-hosted-by-cem-ribbonui.md) keeps as one name. The `dxt pack` file name in
  the docs follows. It takes effect at the next pack; nothing was packed or published.
- **The guard:** `tests/mcp-names.test.mjs` pins the entry in `.mcp.json` and the tracked settings, and the one
  server name in all three places.

## Decisions and reasons
- The server name is `cem-navisworksmcp`, not `cem-navisworksmcp-local`: the server is the same program wherever it
  runs; only the entry says where it points. **Rejected:** `-local` on the server name too.
- The `.dxt` and npm names move with `serverInfo`, as the coordinator approved, because 0006 records them as one
  name. **Rejected:** renaming `serverInfo` alone, which would split the name agents see from the package.
- The tracked `.claude/settings.local.json` is renamed in the same commit, by the coordinator's order, so the
  tree is not stale until the root's readiness `--fix`. The untracked `.codex/config.toml` is left to it.
- Unchanged, because they only look alike: the product version key `"navisworks": "2027"` in `mcp_manifest.json`,
  `NAVISWORKS_API_PORT`, the npm keyword, the skill name, upstream's `waabe-navisworks-mcp.dxt` files and READMEs.
  History stays as written: past log entries, [commits 2026-11](../commits/2026-11.md) and the smoke-test results.

## Verified
The new guard red first on the old names (3/3 failed), then green. `npm test` in `MCP_Client/server` and
`run-tests.ps1 -Repos navismcp`: 59/59 (56 before plus the three new ones). Wiki lint 0/0. No C# changed, so no
build; the new names reach a Claude Desktop `.dxt` at its next pack; nothing ran in Navisworks.
