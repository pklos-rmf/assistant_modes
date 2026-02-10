import http, { IncomingMessage, ServerResponse } from "http";
import { parse } from "url";

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 8080;

function getHtml(
  title: string = "Hello World - Node.js",
  message: string = "Hello, that’s the AI Masterclass!",
  req?: IncomingMessage
): string {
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
    <title>${title}</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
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
            background: rgba(255, 255, 255, 0.12);
            border-radius: 16px;
            backdrop-filter: blur(10px);
            max-width: 600px;
        }
        h1 {
            font-size: 2.8rem;
            margin-bottom: 1rem;
        }
        .info {
            font-size: 1.1rem;
            opacity: 0.9;
            margin: 0.25rem 0;
        }
        .footer {
            margin-top: 1.5rem;
            font-size: 0.9rem;
            opacity: 0.75;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>${message}</h1>

        <p class="info">Running on Node.js ${nodeVersion}</p>
        <p class="info">Server time: ${dateStr}</p>

        ${
          req
            ? `<div class="footer">
                <p>Method: ${req.method}</p>
                <p>URL: ${req.url}</p>
               </div>`
            : ""
        }
    </div>
</body>
</html>`;
}

const server = http.createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    const parsedUrl = parse(req.url ?? "", true);
    const pathname = parsedUrl.pathname;
    const name = parsedUrl.query.name ?? "World";

    // 🔹 Health check (useful for Docker / infra)
    if (pathname === "/health") {
      res.statusCode = 200;
      res.setHeader("Content-Type", "text/plain");
      res.end("OK");
      return;
    }

    // 🔹 About page
    if (pathname === "/about") {
      res.statusCode = 200;
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(
        getHtml(
          "About",
          "This server is running pure Node.js with zero frameworks 🚀",
          req,
        ),
      );
      return;
    }

    // 🔹 Default page
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(
      getHtml(
        "Home",
        `Hello ${name}, welcome to the AI Masterclass`,
        req,
      ),
    );
  },
);

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
