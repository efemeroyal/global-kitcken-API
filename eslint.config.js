const js = require('@eslint/js');
module.exports = [
  js.configs.recommended,
  {
    languageOptions: { ecmaVersion: 2021, globals: { require: 'readonly', module: 'readonly', exports: 'readonly', process: 'readonly', __dirname: 'readonly', console: 'readonly', Promise: 'readonly' } },
    rules: { 'no-console': 'off', 'no-unused-vars': ['error', { argsIgnorePattern: 'next' }], 'semi': ['error','always'], 'quotes': ['error','single'] }
  }
];
