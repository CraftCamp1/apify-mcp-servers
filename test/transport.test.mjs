import assert from 'node:assert/strict';
import test from 'node:test';
import { extractJsonRpcMessages, forwardJsonRpc } from '../bin/apify-mcp.mjs';

for (const newline of ['\n', '\r\n']) {
  test(`SSE joins multiline data into one JSON-RPC message (${JSON.stringify(newline)})`, () => {
    const body = [
      ': keep-alive',
      'event: message',
      'id: 42',
      'data: {"jsonrpc":"2.0",',
      'data: "id":1,"result":{"ok":true}}',
      '',
      'data: {"jsonrpc":"2.0","id":2,"result":{}}',
      '',
      'data: [DONE]',
      '',
    ].join(newline);
    const messages = extractJsonRpcMessages(body, 'text/event-stream; charset=utf-8');
    assert.deepEqual(messages.map((message) => JSON.parse(message)), [
      { jsonrpc: '2.0', id: 1, result: { ok: true } },
      { jsonrpc: '2.0', id: 2, result: {} },
    ]);
  });
}

test('SSE ignores comments and empty events and accepts data without a space', () => {
  assert.deepEqual(extractJsonRpcMessages(': heartbeat\n\nevent: ping\n\ndata:\n\n', 'text/event-stream'), []);
  assert.deepEqual(extractJsonRpcMessages('data:{"jsonrpc":"2.0","id":0,"result":{}}'), [
    '{"jsonrpc":"2.0","id":0,"result":{}}',
  ]);
});

test('forwardJsonRpc forwards an existing session and preserves string request IDs on HTTP errors', async () => {
  const result = await forwardJsonRpc('https://example.invalid/mcp', 'synthetic-token',
    '{"jsonrpc":"2.0","id":"request-1","method":"tools/list"}', 'existing-session',
    async (_endpoint, init) => {
      assert.equal(init.headers['Mcp-Session-Id'], 'existing-session');
      assert.equal(init.headers.Authorization, 'Bearer synthetic-token');
      return new Response('Unavailable', { status: 503 });
    });
  assert.equal(result.sessionId, 'existing-session');
  assert.deepEqual(JSON.parse(result.messages[0]), {
    jsonrpc: '2.0', id: 'request-1', error: { code: -32000, message: 'Remote MCP HTTP 503: Unavailable' },
  });
});
