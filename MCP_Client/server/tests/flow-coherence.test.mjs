// Cemengal: CEMENGAL/CEM_Workspace#55 (Contract v1 §3). The flow source at the repo's root, flujo.fuente.json, is
// coherent with this repo's files by CEM_RAG's own checks: comprobar_repo(REPO) gives no problem. CEM_RAG is a
// sibling repo (CEM_IA/CEM_RAG); when its builder is missing the test fails, never skips.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, '..', '..', '..');
const flujo = join(repo, '..', 'CEM_RAG', 'src', 'cem_rag', 'flujo.py');

// Loads flujo.py by its path, in isolated mode, and prints comprobar_repo's problems as JSON.
const PROGRAM = [
    'import importlib.util, json, sys',
    'spec = importlib.util.spec_from_file_location("cem_rag_flujo", sys.argv[1])',
    'module = importlib.util.module_from_spec(spec)',
    'spec.loader.exec_module(module)',
    'print(json.dumps(module.comprobar_repo(sys.argv[2])))',
].join('\n');

test('the flow source is coherent with the repo (CEM_RAG comprobar_repo)', () => {
    assert.ok(existsSync(flujo), `CEM_RAG's flow builder is missing: ${flujo}`);
    const run = spawnSync('python', ['-I', '-c', PROGRAM, flujo, repo], { encoding: 'utf8' });
    assert.equal(run.error, undefined, `python could not run: ${run.error?.message}`);
    assert.equal(run.status, 0, run.stderr);
    assert.deepEqual(JSON.parse(run.stdout.trim().split(/\r?\n/).pop()), []);
});
