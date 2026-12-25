import assert from 'node:assert/strict';
import test from 'node:test';
import { extractJsonRpcMessages, forwardJsonRpc } from '../bin/apify-mcp.mjs';

for (const newline of ['\n', '\r\n', '\r']) {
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

test('SSE delivers complete stdio lines and releases an open stream after the matching response', { timeout: 5000 }, async () => {
  const progress = { jsonrpc: '2.0', method: 'notifications/progress', params: { message: 'café' } };
  const reply = { jsonrpc: '2.0', id: 0, result: { ok: true } };
  const data = ':\r\nid: 1\r\ndata: ' + JSON.stringify(progress) +
    '\r\n\r\ndata: {"jsonrpc":"2.0",\r\ndata: "id":0,"result":{"ok":true}}\r\n\r\n';
  let cancelled = false;
  const body = new ReadableStream({
    start(controller) {
      for (const byte of new TextEncoder().encode(data)) controller.enqueue(Uint8Array.of(byte));
    },
    cancel() { cancelled = true; },
  });
  const result = await forwardJsonRpc('https://example.invalid', 'token',
    '{"jsonrpc":"2.0","id":0,"method":"tools/list"}', null,
    async () => new Response(body, { headers: { 'Content-Type': 'Text/Event-Stream; charset=UTF-8' } }));
  assert.deepEqual(result.messages.map((line) => JSON.parse(line)), [progress, reply]);
  for (const line of result.messages) assert.doesNotMatch(line, /[\r\n]/);
  assert.ok(cancelled);
});

test('malformed stdio input is rejected before fetch', async () => {
  let calls = 0;
  for (const [line, code] of [['{', -32700], ['null', -32600], ['[]', -32600], ['{"jsonrpc":"2.0","id":0}', -32600]]) {
    const result = await forwardJsonRpc('https://example.invalid', 'token', line, null, async () => calls++);
    const error = JSON.parse(result.messages[0]);
    assert.equal(error.id, null);
    assert.equal(error.error.code, code);
  }
  assert.equal(calls, 0);
});

test('pretty JSON is one stdio message and malformed or missing replies become request errors', async () => {
  const send = (body) => forwardJsonRpc('https://example.invalid', 'token',
    '{"jsonrpc":"2.0","id":"a","method":"tools/list"}', null, async () => new Response(body));
  const reply = { jsonrpc: '2.0', id: 'a', result: {} };
  const { messages } = await send(JSON.stringify(reply, null, 2));
  assert.doesNotMatch(messages[0], /[\r\n]/);
  assert.deepEqual(JSON.parse(messages[0]), reply);
  for (const body of ['<html>oops</html>', '', 'null', '{"jsonrpc":"2.0","id":42,"result":{}}']) {
    const result = await send(body);
    const error = JSON.parse(result.messages[0]);
    assert.equal(error.id, 'a');
    assert.equal(error.error.code, -32000);
  }
});

test('HTTP failures do not manufacture responses to notifications or client replies', async () => {
  for (const message of [{ method: 'notifications/initialized' }, { id: 1, result: {} }]) {
    const result = await forwardJsonRpc('https://example.invalid', 'token',
      JSON.stringify({ jsonrpc: '2.0', ...message }), 'session',
      async () => new Response('Unavailable', { status: 503 }));
    assert.deepEqual(result.messages, []);
  }
});

test('HTTP errors stop reading at the diagnostic limit', { timeout: 5000 }, async () => {
  let cancelled = false;
  const body = new ReadableStream({
    start(controller) { controller.enqueue(new TextEncoder().encode('x'.repeat(400))); },
    cancel() { cancelled = true; },
  });
  const result = await forwardJsonRpc('https://example.invalid', 'token',
    '{"jsonrpc":"2.0","id":0,"method":"tools/list"}', null, async () => new Response(body, { status: 503 }));
  assert.ok(cancelled);
  assert.equal(JSON.parse(result.messages[0]).error.message, 'Remote MCP HTTP 503: ' + 'x'.repeat(300));
});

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
