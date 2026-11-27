'use strict';

const http = require('http');
const { PrismaClient } = require('@prisma/client');
const router = require('./lib/router');

const prisma = new PrismaClient();

const port = process.env.PORT || 8000;

const server = http.createServer(async (req, res) => {
  const started = Date.now();
  res.on('finish', () => {
    console.info(
      `[${new Date().toISOString()}] ${req.method} ${req.url} -> ${res.statusCode} (${Date.now() - started}ms)`
    );
  });
  try {
    await router.route(req, res, prisma);
  } catch (err) {
    console.error('Server Error', err);
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    }
    res.end('500 - サーバーでエラーが起きました。');
  }
});

server.listen(port, () => {
  console.info(`Listening on ${port}`);
});
