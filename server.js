const http = require('http');
const fs = require('fs');
const path = require('path');

const DEFAULT_PORT = 8000;
const parsedPort = Number.parseInt(process.env.PORT || '', 10);
const PORT = Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort <= 65535
  ? parsedPort
  : DEFAULT_PORT;
const HOST = process.env.HOST || '0.0.0.0';
const PUBLIC_DIR = path.resolve(__dirname, 'public');

const MIME_TYPES = Object.freeze({
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.otf': 'font/otf',
  '.pdf': 'application/pdf'
});

const SECURITY_HEADERS = Object.freeze({
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: https:",
    "connect-src 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'"
  ].join('; '),
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'Cross-Origin-Opener-Policy': 'same-origin'
});

const ERROR_MESSAGES = Object.freeze({
  400: { title: 'Bad Request', detail: 'The requested URL could not be processed.' },
  403: { title: 'Access Denied', detail: 'You do not have permission to access this resource.' },
  404: { title: 'Page Not Found', detail: 'The page or resource you are looking for does not exist.' },
  405: { title: 'Method Not Allowed', detail: 'Only GET and HEAD requests are supported.' },
  500: { title: 'Internal Server Error', detail: 'Something went wrong while serving your request.' }
});

function sendError(res, statusCode, method) {
  const info = ERROR_MESSAGES[statusCode] || ERROR_MESSAGES[500];
  const headers = {
    ...SECURITY_HEADERS,
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store'
  };
  if (statusCode === 405) {
    headers.Allow = 'GET, HEAD';
  }
  const body = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${statusCode} — ${info.title} | Edura Hub</title>
  <link rel="stylesheet" href="/css/edura.css">
</head>
<body class="error-page">
  <main class="error-card">
    <p class="error-code">${statusCode}</p>
    <h1>${info.title}</h1>
    <p>${info.detail}</p>
    <a class="btn btn-primary" href="/index.html">Back to Edura Hub</a>
  </main>
</body>
</html>`;
  res.writeHead(statusCode, headers);
  res.end(method === 'HEAD' ? undefined : body);
}

function isHiddenOrBlocked(relativePath) {
  const segments = relativePath.split(/[\\/]+/).filter(Boolean);
  return segments.some((segment) => segment.startsWith('.'));
}

function resolveSafePath(rawUrl) {
  let pathname;
  try {
    const parsed = new URL(rawUrl || '/', 'http://localhost');
    pathname = decodeURIComponent(parsed.pathname);
  } catch {
    return { error: 400 };
  }

  if (pathname.includes('\0') || pathname.includes('\\')) {
    return { error: 400 };
  }

  const relativePath = pathname.replace(/^\/+/, '');
  if (isHiddenOrBlocked(relativePath)) {
    return { error: 403 };
  }

  const target = relativePath === '' ? 'index.html' : (relativePath === 'favicon.ico' ? 'favicon.svg' : relativePath);
  const resolved = path.resolve(PUBLIC_DIR, target);

  if (resolved !== PUBLIC_DIR && !resolved.startsWith(PUBLIC_DIR + path.sep)) {
    return { error: 403 };
  }

  return { filePath: resolved };
}

function getCacheControl(ext) {
  if (ext === '.html') return 'no-cache';
  if (['.css', '.js', '.mjs', '.json'].includes(ext)) return 'public, max-age=3600';
  return 'public, max-age=86400';
}

function serveFile(filePath, req, res) {
  fs.stat(filePath, (statErr, stats) => {
    if (statErr) {
      return sendError(res, statErr.code === 'ENOENT' ? 404 : 500, req.method);
    }

    if (stats.isDirectory()) {
      const indexFile = path.resolve(filePath, 'index.html');
      if (!indexFile.startsWith(PUBLIC_DIR + path.sep)) {
        return sendError(res, 403, req.method);
      }
      return serveFile(indexFile, req, res);
    }

    if (!stats.isFile()) {
      return sendError(res, 403, req.method);
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext];
    if (!contentType) {
      return sendError(res, 403, req.method);
    }

    const headers = {
      ...SECURITY_HEADERS,
      'Content-Type': contentType,
      'Content-Length': stats.size,
      'Cache-Control': getCacheControl(ext)
    };

    if (req.method === 'HEAD') {
      res.writeHead(200, headers);
      return res.end();
    }

    res.writeHead(200, headers);
    const stream = fs.createReadStream(filePath);
    stream.on('error', () => {
      if (!res.headersSent) {
        sendError(res, 500, req.method);
      } else {
        res.destroy();
      }
    });
    stream.pipe(res);
  });
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return sendError(res, 405, req.method);
  }

  const result = resolveSafePath(req.url);
  if (result.error) {
    return sendError(res, result.error, req.method);
  }

  return serveFile(result.filePath, req, res);
});

server.on('clientError', (_err, socket) => {
  if (socket.writable) {
    socket.end('HTTP/1.1 400 Bad Request\r\n\r\n');
  }
});

if (require.main === module) {
  server.listen(PORT, HOST, () => {
    console.log(`Edura Hub server running at http://localhost:${PORT}/`);
  });
}

module.exports = { server, resolveSafePath, SECURITY_HEADERS };
