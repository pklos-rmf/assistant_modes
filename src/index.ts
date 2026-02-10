import http, { IncomingMessage, ServerResponse } from 'http';

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 8080;

const server = http.createServer((req: IncomingMessage, res: ServerResponse) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello, World!\n');
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});