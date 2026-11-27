'use strict';

const pug = require('pug');
const Cookies = require('cookies');
const path = require('path');
const { parseBody, redirect } = require('./handler-utils');

const THEME_COOKIE_OPTIONS = {
  maxAge: 30 * 24 * 60 * 60 * 1000,
  httpOnly: true,
  sameSite: 'lax',
};

function currentTheme(req, res) {
  const cookies = new Cookies(req, res);
  return cookies.get('theme') === 'dark' ? 'dark' : 'light';
}

async function list(req, res, prisma) {
  const tasks = await prisma.task.findMany({ orderBy: { id: 'desc' } });
  const doneCount = tasks.filter((task) => task.done).length;
  const html = pug.renderFile(path.join(__dirname, '..', 'views', 'index.pug'), {
    tasks,
    doneCount,
    totalCount: tasks.length,
    theme: currentTheme(req, res),
  });
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
}

async function create(req, res, prisma) {
  const params = await parseBody(req);
  const title = (params.get('title') || '').trim();
  if (!title) return redirect(res, '/');
  if (title.length > 140) {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('タイトルは140文字までです。');
    return;
  }
  await prisma.task.create({ data: { title } });
  redirect(res, '/');
}

async function toggle(req, res, prisma, match) {
  const id = Number(match[1]);
  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('そのタスクはありません。');
    return;
  }
  await prisma.task.update({ where: { id }, data: { done: !task.done } });
  redirect(res, '/');
}

async function remove(req, res, prisma, match) {
  const id = Number(match[1]);
  await prisma.task.delete({ where: { id } }).catch(() => null);
  redirect(res, '/');
}

async function theme(req, res) {
  const params = await parseBody(req);
  const cookies = new Cookies(req, res);
  cookies.set('theme', params.get('theme') === 'dark' ? 'dark' : 'light', THEME_COOKIE_OPTIONS);
  redirect(res, '/');
}

module.exports = { list, create, toggle, remove, theme };
