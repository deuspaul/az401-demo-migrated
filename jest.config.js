// PLACEHOLDER SAMPLE — not the final course app
module.exports = {
  reporters: ['default', ['jest-junit', { outputDirectory: 'test-results', outputName: 'junit.xml' }]],
  coverageReporters: ['text', 'text-summary', 'cobertura', 'json-summary'],
  collectCoverageFrom: ['src/**/*.js', 'packages/demo-utils/src/**/*.js', '!src/server.js'],
  projects: [
    { displayName: 'unit', testEnvironment: 'node', testMatch: ['<rootDir>/tests/unit/**/*.test.js', '<rootDir>/packages/demo-utils/tests/**/*.test.js'] },
    { displayName: 'integration', testEnvironment: 'node', testMatch: ['<rootDir>/tests/integration/**/*.test.js'] }
  ]
};
