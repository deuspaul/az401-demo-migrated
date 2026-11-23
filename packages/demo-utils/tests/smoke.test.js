const utils = require('..');
test('exports the public API', () => {
  expect(Object.keys(utils).sort()).toEqual(['calver', 'compareVersions', 'parseVersion', 'slugify']);
});
