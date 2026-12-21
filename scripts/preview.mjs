import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const project = new URL('../', import.meta.url);
const types = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', jpg: 'image/jpeg', png: 'image/png', svg: 'image/svg+xml' };
createServer(async (request, response) => {
  try {
    const path = new URL(request.url, 'http://localhost').pathname;
    const relative = ['/', '/preview', '/preview/', '/preview/index.html'].includes(path)
      ? 'preview/index.html'
      : /^\/templates\/assets\/[a-zA-Z0-9_./-]+$/.test(path) && !path.includes('..')
        ? path.slice(1)
        : null;
    if (!relative) { response.writeHead(404); response.end('Not found'); return; }
    const content = await readFile(fileURLToPath(new URL(relative, project)));
    response.writeHead(200, { 'Content-Type': types[relative.split('.').pop()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    response.end(content);
  } catch {
    response.writeHead(404);
    response.end('Not found');
  }
}).listen(4173, '127.0.0.1', () => console.log('Preview: http://localhost:4173/preview/\nStatic design preview; Ctrl+C to stop.'));
