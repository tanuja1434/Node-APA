const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 4000;

const server = http.createServer((request, response) => {
  const parsedUrl = url.parse(request.url, true);
  const pathname = parsedUrl.pathname;

  if (pathname === '/') {
    response.setHeader('Content-Type', 'text/plain');
    response.end('hi');

  } else if (pathname === '/json') {
    response.setHeader('Content-Type', 'application/json');
    response.end(JSON.stringify({ text: 'hi', numbers: [1, 2, 3] }));

  } else if (pathname === '/echo') {
    if (request.method === 'GET') {
      const input = parsedUrl.query.input || '';
      const responseData = {
        normal: input,
        upper: input.toUpperCase(),
        lower: input.toLowerCase(),
        length: input.length
      };
      response.setHeader('Content-Type', 'application/json');
      response.end(JSON.stringify(responseData));

    } else if (request.method === 'POST') {
      let body = '';
      request.on('data', chunk => {
        body += chunk.toString();
      });
      request.on('end', () => {
        const params = new URLSearchParams(body);
        const input = params.get('input') || '';
        const responseData = {
          normal: input,
          upper: input.toUpperCase(),
          lower: input.toLowerCase(),
          length: input.length
        };
        response.setHeader('Content-Type', 'application/json');
        response.end(JSON.stringify(responseData));
      });
    }

  } else if (pathname === '/form') {
    fs.readFile(path.join(__dirname, 'chat.html'), (err, data) => {
      if (err) {
        response.statusCode = 500;
        response.end('Error loading chat.html');
      } else {
        response.setHeader('Content-Type', 'text/html');
        response.end(data);
      }
    });

  } else if (pathname.startsWith('/public/')) {
    const filePath = path.join(__dirname, pathname);
    fs.readFile(filePath, (err, data) => {
      if (err) {
        response.statusCode = 404;
        response.end('File not found');
      } else {
        if (filePath.endsWith('.css')) response.setHeader('Content-Type', 'text/css');
        if (filePath.endsWith('.js')) response.setHeader('Content-Type', 'application/javascript');
        response.end(data);
      }
    });

  } else {
    response.statusCode = 404;
    response.end('Not Found');
  }
});

server.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});
