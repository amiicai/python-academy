// Serves dist/ and applies the same global headers as public/_headers, to test the CSP locally.
import http from 'http'; import fs from 'fs'; import path from 'path'
const csp = fs.readFileSync('public/_headers', 'utf8').match(/Content-Security-Policy: (.*)/)[1]
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' }
http.createServer((q, r) => { let f = path.join('dist', q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html'
  if (!fs.existsSync(f)) { r.writeHead(404); return r.end() }
  r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream', 'Content-Security-Policy': csp, 'X-Content-Type-Options': 'nosniff' }); fs.createReadStream(f).pipe(r) }).listen(4174)
