// @ts-check
import js from '@eslint/js';
import boundaries from 'eslint-plugin-boundaries';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist/**', 'coverage/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.ts'],
    // Makes type-import rules aware of NestJS decorator metadata, so injected classes stay value imports.
    languageOptions: {
      parserOptions: { sourceType: 'module', emitDecoratorMetadata: true, experimentalDecorators: true },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', disallowTypeAnnotations: false, fixStyle: 'inline-type-imports' },
      ],
    },
  },
  {
    // Module boundaries — see src/modules/README.md
    files: ['src/**/*.ts'],
    plugins: { boundaries },
    settings: {
      'import/resolver': { typescript: { project: './tsconfig.json' } },
      'boundaries/include': ['src/**/*'],
      'boundaries/elements': [
        { type: 'module', pattern: 'src/modules/*', capture: ['moduleName'] },
        { type: 'infrastructure', pattern: 'src/infrastructure/*', capture: ['name'] },
        { type: 'config', pattern: 'src/config' },
        { type: 'health', pattern: 'src/health' },
        { type: 'app', pattern: 'src/*.ts', mode: 'file' },
      ],
    },
    rules: {
      'boundaries/element-types': [
        'error',
        {
          default: 'disallow',
          rules: [
            { from: 'module', allow: ['module', 'infrastructure', 'config'] },
            { from: 'infrastructure', allow: ['infrastructure', 'config'] },
            { from: 'health', allow: ['infrastructure', 'config'] },
            { from: 'app', allow: ['module', 'infrastructure', 'config', 'health', 'app'] },
          ],
        },
      ],
      'boundaries/entry-point': [
        'error',
        {
          default: 'disallow',
          rules: [
            { target: ['module'], allow: 'index.ts' },
            { target: ['infrastructure', 'config', 'health', 'app'], allow: '**' },
          ],
        },
      ],
    },
  },
);
