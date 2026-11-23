// DEMO-06 step 5: comment out this whole file (or the describe block) to drop line coverage below the 80 % gate.
const { slugify, parseVersion, compareVersions, calver } = require('../../packages/demo-utils');

describe('@az401/demo-utils', () => {
  test('slugify', () => expect(slugify('  Hello, AZ-401 World! ')).toBe('hello-az-401-world'));
  test('parseVersion handles pre-release labels', () => {
    expect(parseVersion('1.0.0-beta.1')).toEqual({ major: 1, minor: 0, patch: 0, pre: 'beta.1' });
    expect(parseVersion('2.3.4')).toEqual({ major: 2, minor: 3, patch: 4, pre: null });
    expect(() => parseVersion('not-a-version')).toThrow('Invalid SemVer');
  });
  test('compareVersions orders SemVer, pre-release before release', () => {
    expect(compareVersions('1.0.0', '1.0.1')).toBe(-1);
    expect(compareVersions('1.2.0', '1.1.9')).toBe(1);
    expect(compareVersions('2.0.0', '1.9.9')).toBe(1);
    expect(compareVersions('1.0.0-beta.1', '1.0.0')).toBe(-1);
    expect(compareVersions('1.0.0', '1.0.0-beta.1')).toBe(1);
    expect(compareVersions('1.0.0-beta.1', '1.0.0-beta.2')).toBe(-1);
    expect(compareVersions('1.0.0', '1.0.0')).toBe(0);
  });
  test('calver formats a date-based version', () => {
    expect(calver(new Date(Date.UTC(2026, 10, 22)), 3)).toBe('2026.11.22.3');
  });
});
