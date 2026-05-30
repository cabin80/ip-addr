const http = require('http');

const server = http.createServer((req, res) => {
  const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim()
    || req.socket.remoteAddress
    || 'unknown';

  const ua = req.headers['user-agent'] || 'N/A';

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>C2 的 IP 查询</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      min-height: 100vh;
      background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
      display: flex; align-items: center; justify-content: center;
      font-family: 'SF Mono', 'Fira Code', monospace;
    }
    .card {
      background: rgba(255,255,255,0.06);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 20px;
      padding: 60px 80px;
      text-align: center;
      box-shadow: 0 25px 60px rgba(0,0,0,0.5);
    }
    .label { color: #8a8aaa; font-size: 14px; letter-spacing: 4px; text-transform: uppercase; margin-bottom: 16px; }
    .ip {
      font-size: 56px;
      font-weight: 700;
      color: #fff;
      text-shadow: 0 0 40px rgba(100,140,255,0.3);
      letter-spacing: 2px;
    }
    .tag {
      margin-top: 30px;
      display: inline-block;
      background: rgba(100,140,255,0.15);
      border: 1px solid rgba(100,140,255,0.25);
      color: #7a9aff;
      padding: 6px 20px;
      border-radius: 30px;
      font-size: 13px;
    }
    .footer {
      margin-top: 40px;
      color: #555;
      font-size: 12px;
      letter-spacing: 1px;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="label">YOUR IP ADDRESS</div>
    <div class="ip">${ip}</div>
    <div class="tag">C2 · Seoul</div>
    <div class="footer">${new Date().toISOString()}</div>
  </div>
</body>
</html>
  `);
});

const PORT = 8082;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`IP display running on http://0.0.0.0:${PORT}`);
});
