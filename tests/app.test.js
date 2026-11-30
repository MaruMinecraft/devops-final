const request = require('supertest');
const app = require('../app');

test('GET / returns project name', async () => {
  const res = await request(app).get('/');
  expect(res.text).toBe('DevOps Final Project');
});

test('GET /health returns ok', async () => {
  const res = await request(app).get('/health');
  expect(res.body).toEqual({ status: 'ok' });
});

test('GET /metrics exposes http_requests_total', async () => {
  await request(app).get('/');
  const res = await request(app).get('/metrics');
  expect(res.text).toContain('http_requests_total');
});

test('database is reachable', async () => {
  const { Client } = require('pg');
  const c = new Client({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    user: process.env.DB_USER || 'test',
    password: process.env.DB_PASSWORD || 'test',
    database: process.env.DB_NAME || 'testdb',
  });
  await c.connect();
  expect((await c.query('SELECT 1 AS n')).rows[0].n).toBe(1);
  await c.end();
});