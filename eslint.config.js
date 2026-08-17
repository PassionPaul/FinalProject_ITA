import js from '@eslint/js';

export default [
  {
    ignores: [
      'node_modules/**',
      'playwright-report/**',
      'allure-results/**',
      'allure-report/**',
      'test-results/**'
    ]
  },
  js.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        console: 'readonly',
        process: 'readonly'
      }
    },
    linterOptions: {
      reportUnusedDisableDirectives: 'error'
    },
    rules: {
      'id-match': [
        'error',
        '^(?:[a-z][a-zA-Z0-9]*|[A-Z][a-zA-Z0-9]*)$',
        {
          properties: false,
          onlyDeclarations: true,
          ignoreDestructuring: true
        }
      ]
    }
  }
];
