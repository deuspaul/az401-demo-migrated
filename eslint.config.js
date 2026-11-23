module.exports = [
  { ignores: ['coverage/**', 'test-results/**', 'node_modules/**'] },
  { files: ['**/*.js'], languageOptions: { ecmaVersion: 2023, sourceType: 'commonjs',
      globals: { require: 'readonly', module: 'writable', process: 'readonly', console: 'readonly', URL: 'readonly', fetch: 'readonly',
                 describe: 'readonly', test: 'readonly', expect: 'readonly' } },
    rules: { 'no-unused-vars': 'error', 'no-undef': 'error' } }
];
