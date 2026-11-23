const request = require('supertest');
const http = require('node:http');
const { handler } = require('../../src/app');
const server = http.createServer(handler);

describe('API', () => {
  test('GET /api/items returns all items', async () => {
    const res = await request(server).get('/api/items');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(4);
  });
  test('GET /api/items?limit=2 returns two items', async () => {
    const res = await request(server).get('/api/items?limit=2');
    expect(res.body).toHaveLength(2);
  });
  test('GET /api/items/:id returns one item with a slug', async () => {
    const res = await request(server).get('/api/items/2');
    expect(res.status).toBe(200);
    expect(res.body.slug).toBe('bicep-template-pack');
  });
  test('GET /api/items/:id returns 404 for a missing item', async () => {
    const res = await request(server).get('/api/items/99');
    expect(res.status).toBe(404);
  });
  test('GET /api/version returns the package version', async () => {
    const res = await request(server).get('/api/version');
    expect(res.body.version).toMatch(/^\d+\.\d+\.\d+/);
  });
  test('unknown route and non-GET return errors', async () => {
    expect((await request(server).get('/nope')).status).toBe(404);
    expect((await request(server).post('/api/items')).status).toBe(405);
  });
});
