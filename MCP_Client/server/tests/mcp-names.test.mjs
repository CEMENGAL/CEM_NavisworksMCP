// Cemengal: the MCP names follow the repo (root decision 0050 point 8, CEMENGAL/CEM_Workspace#12).
// The entry agents register is cem-<repo>-local, since this server runs on the user's computer; the
// server's own name (serverInfo, the .dxt and the npm package) is cem-<repo>, the same program wherever it runs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, '..', '..', '..');
const json = path => JSON.parse(readFileSync(join(repo, path), 'utf8'));

const ENTRY = 'cem-navisworksmcp-local';
const SERVER = 'cem-navisworksmcp';

test('.mcp.json declares the entry as cem-navisworksmcp-local, running this client', () => {
    const servers = json('.mcp.json').mcpServers;
    assert.deepEqual(servers[ENTRY]?.args, ['MCP_Client/server/index.js']);
    assert.equal(servers.navisworks, undefined);
});

// The Claude settings that enable the entry (.claude/settings.local.json) are generated on each machine
// by the root's readiness --fix (CEMENGAL/CEM_Workspace#19), so they are ignored, never tracked, and no
// test reads them. What the repo still owns: it keeps that file out of git, and its tracked .mcp.json
// carries no entry under the old name.
test('the per-machine Claude settings stay out of git, and .mcp.json drops the old entry name', () => {
    const ignored = readFileSync(join(repo, '.gitignore'), 'utf8').split(/\r?\n/).map(line => line.trim());
    assert.ok(ignored.includes('.claude/settings.local.json'));
    assert.ok(!Object.keys(json('.mcp.json').mcpServers).includes('navisworks'));
});

test('the server names itself cem-navisworksmcp in serverInfo, the .dxt manifest and the npm package', () => {
    const index = readFileSync(join(repo, 'MCP_Client', 'server', 'index.js'), 'utf8');
    assert.match(index, new RegExp(`\\{\\s*name:\\s*'${SERVER}',\\s*version:`));
    assert.equal(json('MCP_Client/manifest.json').name, SERVER);
    assert.equal(json('MCP_Client/server/package.json').name, SERVER);
});
