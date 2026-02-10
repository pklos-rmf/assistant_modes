import http, { IncomingMessage, ServerResponse } from "http";

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 8080;

function getHtml(): string {
  const nodeVersion = process.version;
  const now = new Date();

  const pad = (n: number) => n.toString().padStart(2, "0");
  const dateStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
    now.getDate(),
  )} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(
    now.getSeconds(),
  )}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI Masterclass</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            margin: 0;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: #fff;
        }
        .container {
            text-align: center;
            padding: 2rem;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 16px;
            backdrop-filter: blur(10px);
        }
        h1 {
            font-size: 3rem;
            margin-bottom: 1rem;
        }
        .php-info {
            font-size: 1.2rem;
            opacity: 0.9;
        }
    </style>
</head>

<body>
    <div class="container">
        <h1>Hello, thats the AI Masterclass!</h1>
        <p class="php-info">
            Running on Node.js ${nodeVersion}
        </p>
        <p class="php-info">
            Server time: ${dateStr}
        </p>
    </div>
</body>
</html>`;
}

const server = http.createServer(
  (_req: IncomingMessage, res: ServerResponse) => {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(getHtml());
  },
);

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
