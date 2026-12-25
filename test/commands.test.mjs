import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';

function tempDir(t) {
  const dir = mkdtempSync(join(tmpdir(), 'apify-mcp-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test('linked CLI forwards negotiated headers and keeps stdio synchronized after invalid input', (t) => {
  const dir = tempDir(t);
  symlinkSync(resolve('bin'), join(dir, 'bin'), 'junction');
  const mock = join(dir, 'mock.cjs');
  writeFileSync(mock, `
    global.fetch = async (_, { headers, body }) => {
      const { id, method } = JSON.parse(body);
      if (method === 'initialize') {
        return new Response(JSON.stringify({ jsonrpc: '2.0', id, result: { protocolVersion: '2025-06-18' } }),
          { headers: { 'Mcp-Session-Id': 'session' } });
      }
      if (!method || id === undefined) throw new Error('offline');
      const result = [headers['Mcp-Session-Id'], headers['MCP-Protocol-Version']];
      return new Response(JSON.stringify({ jsonrpc: '2.0', id, result }, null, 2));
    };
  `);
  const child = spawnSync(process.execPath, ['--require', mock, join(dir, 'bin', 'apify-mcp.mjs'), 'all'], {
    encoding: 'utf8',
    env: { ...process.env, APIFY_TOKEN: 'synthetic-token' },
    input: [
      '{',
      '{"jsonrpc":"2.0","id":0,"method":"initialize"}',
      '{"jsonrpc":"2.0","method":"notifications/initialized"}',
      '{"jsonrpc":"2.0","id":1,"method":"tools/list"}',
    ].join('\n'),
  });
  assert.equal(child.status, 0, child.stderr);
  const lines = child.stdout.trim().split('\n').map((line) => JSON.parse(line));
  assert.deepEqual(lines.map((msg) => msg.id), [null, 0, 1]);
  assert.equal(lines[0].error.code, -32700);
  assert.deepEqual(lines[2].result, ['session', '2025-06-18']);
});

test('manifest filtering preserves unrelated files and rejects an empty selection', (t) => {
  const dir = tempDir(t);
  const generate = (...args) => spawnSync(process.execPath,
    ['scripts/generate_mcp_manifests.mjs', '--out-dir', dir, '--only', ...args], { encoding: 'utf8' });
  const keep = join(dir, 'keep.txt');
  writeFileSync(keep, 'keep');
  const first = generate('seo-llms-auditor,shopify-store-intel');
  assert.equal(first.status, 0, first.stderr);
  const stale = join(dir, 'shopify-store-intel', 'server.json');
  assert.ok(existsSync(stale));
  const second = generate('seo-llms-auditor');
  assert.equal(second.status, 0, second.stderr);
  assert.ok(!existsSync(stale));
  assert.equal(generate().status, 1);
  assert.equal(generate(' , ').status, 1);
  const index = JSON.parse(readFileSync(join(dir, 'manifest-index.json'), 'utf8'));
  assert.deepEqual(index.map((row) => row.slug), ['seo-llms-auditor']);
  assert.equal(readFileSync(keep, 'utf8'), 'keep');
});
