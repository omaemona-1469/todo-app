'use strict';

const fs = require('fs');
const path = require('path');
const tasksHandler = require('./tasks-handler');
const { notFound } = require('./handler-utils');

const CONTENT_TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

const routes = [
  ['GET', /^\/$/, tasksHandler.list],
  ['POST', /^\/tasks$/, tasksHandler.create],
  ['POST', /^\/tasks\/(\d+)\/toggle$/, tasksHandler.toggle],
  ['POST', /^\/tasks\/(\d+)\/delete$/, tasksHandler.remove],
  ['POST', /^\/theme$/, tasksHandler.theme],
  ['GET', /^\/health$/, (req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true }));
  }],
];

async function route(req, res, prisma) {
  const url = new URL(req.url, 'http://localhost');

  if (req.method === 'GET' && url.pathname === '/style.css') {
    const filePath = path.join(__dirname, '..', 'public', 'style.css');
    res.writeHead(200, { 'Content-Type': CONTENT_TYPES['.css'] });
    fs.createReadStream(filePath).pipe(res);
    return;
  }

  for (const [method, pattern, handler] of routes) {
    const match = url.pathname.match(pattern);
    if (req.method === method && match) {
      await handler(req, res, prisma, match);
      return;
    }
  }

  notFound(req, res);
}

module.exports = { route };
