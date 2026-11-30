'use strict';

const http = require('node:http');
const assert = require('node:assert/strict');

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>PGC Recovery Preview</title>
<style>
body{font:16px/1.6 system-ui,sans-serif;background:#f5f7fb;color:#172033;margin:0;padding:3rem 1rem}
main{max-width:42rem;margin:auto;padding:2rem;background:white;border:1px solid #d5dbe6;border-radius:14px}
h1{line-height:1.2} .status{font-weight:600;color:#17663d} summary{cursor:pointer}
</style>
</head>
<body><main>
<p>PGC / DEVELOPMENT ONLY</p>
<h1>Codespaces recovery preview</h1>
<p class="status">Preview runtime is operational.</p>
<p>This is an isolated development demonstration. The original application and its submission services are not connected.</p>
<details><summary>Test an interface interaction</summary><p>Synthetic demonstration complete. No information was collected or transmitted.</p></details>
</main></body></html>`;

function createPreview() {
  return http.createServer((req, res) => {
    res.setHeader('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'");
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'no-referrer');
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD' });
      return res.end();
    }
    if (req.url === '/') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(req.method === 'HEAD' ? undefined : page);
    }
    if (req.url === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(req.method === 'HEAD' ? undefined : '{"status":"ok","mode":"isolated-preview"}');
    }
    res.writeHead(404);
    res.end();
  });
}

async function verify() {
  const server = createPreview();
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  const base = 'http://127.0.0.1:' + server.address().port;
  try {
    const root = await fetch(base);
    assert.equal(root.status, 200);
    assert.match(await root.text(), /Codespaces recovery preview/);
    assert.match(root.headers.get('content-security-policy'), /form-action 'none'/);
    const health = await fetch(base + '/health');
    assert.deepEqual(await health.json(), {status:'ok',mode:'isolated-preview'});
    assert.equal((await fetch(base, {method:'POST'})).status, 405);
    for (const path of ['/server.js','/public/index.html','/.git/config','/package.json']) {
      assert.equal((await fetch(base + path)).status, 404);
    }
    console.log('PASS: preview, health, policy, method and source isolation checks');
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
}

if (process.argv.includes('--test')) {
  verify().catch(error => { console.error(error); process.exitCode = 1; });
} else {
  const port = Number(process.env.PORT || 5000);
  createPreview().listen(port, '127.0.0.1', () => {
    console.log('Isolated development preview running on port ' + port);
  });
}
