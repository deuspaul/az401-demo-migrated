// Integration tests: run against a running API (local process or container). BASE_URL defaults to http://localhost:3000
const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';
describe(`integration against ${BASE_URL}`, () => {
  test('items endpoint responds', async () => {
    const res = await fetch(`${BASE_URL}/api/items`);
    expect(res.status).toBe(200);
    expect((await res.json()).length).toBeGreaterThan(0);
  });
  test('version endpoint responds', async () => {
    const res = await fetch(`${BASE_URL}/api/version`);
    expect(res.status).toBe(200);
  });
});
