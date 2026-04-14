const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8000;
const DIR = path.join(__dirname, 'public');

const server = http.createServer((req, res) => {
  let urlPath = decodeURI(req.url.split('?')[0]);
  let filePath = path.join(DIR, urlPath);
  
  if (urlPath === '/' || urlPath === '') {
    filePath = path.join(DIR, 'index.html');
  }

  if (filePath.endsWith(path.sep)) {
    filePath = path.join(filePath, 'index.html');
  }
  
  const extname = path.extname(filePath);
  let contentType = 'text/html';
  
  switch(extname) {
    case '.js':
      contentType = 'application/javascript';
      break;
    case '.css':
      contentType = 'text/css';
      break;
    case '.json':
      contentType = 'application/json';
      break;
    case '.png':
      contentType = 'image/png';
      break;
    case '.jpg':
      contentType = 'image/jpeg';
      break;
    case '.gif':
      contentType = 'image/gif';
      break;
  }
  
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end('<h1>404 - File Not Found</h1>' + filePath);
      return;
    }
    
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
  console.log(`Working directory: ${DIR}`);
});
