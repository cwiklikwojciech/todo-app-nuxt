import antfu from '@antfu/eslint-config'
import pluginPromise from 'eslint-plugin-promise'
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(antfu({
  rules: {
    // antfu
    'antfu/top-level-function': 'off',
    'antfu/if-newline': 'off',
    'antfu/consistent-chaining': 'off',

    // imports
    'perfectionist/sort-imports': ['error', {
      groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
      newlinesBetween: 0,
    }],
    'perfectionist/sort-exports': 'off',

    // custom
    'curly': ['off', 'all'],
    'unused-imports/no-unused-imports': 'error',
    'no-restricted-syntax': [
      'error',
      {
        selector: 'TSEnumDeclaration > TSEnumMember > Literal',
        message: 'Use <object> as const instead',
      },
      {
        selector: 'UnaryExpression[operator="delete"]',
        message: 'Avoid using the `delete` operator.',
      },
      {
        selector: 'ForStatement',
        message: 'Avoid using `for` loops, use array methods instead.',
      },
      {
        selector: 'WhileStatement',
        message: 'Avoid using `while` loops, use array methods instead.',
      },
      {
        selector: 'DoWhileStatement',
        message: 'Avoid using `do...while` loops, use array methods instead.',
      },
    ],
    'unicorn/consistent-function-scoping': ['error', { checkArrowFunctions: false }],
    'no-shadow': 'off',
    'prefer-arrow-callback': 'error',
    'prefer-promise-reject-errors': 'off',
    'perfectionist/sort-named-exports': 'error',
  },

  // [vitest] available via @antfu/eslint-config - https://github.com/vitest-dev/eslint-plugin-vitest
  test: {
    overrides: {
      'test/prefer-lowercase-title': 'off',
    },
  },

  stylistic: {
    overrides: {
      'style/brace-style': ['error', '1tbs'],
      'style/operator-linebreak': ['error', 'before', {
        overrides: { '=': 'after' },
      }],
      'style/padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: '*', next: 'return' },
      ],
      'style/max-len': ['error', {
        code: 130,
        ignoreComments: true,
        ignoreUrls: true,
        ignorePattern: '^import\\s.*$|^const\\s\\{[^}]*\\}\\s*=.*$',
      }],
      'style/object-curly-newline': ['error', {
        ObjectPattern: {
          minProperties: 4,
          multiline: false,
        },
        ImportDeclaration: {
          minProperties: 5,
          multiline: false,
        },
        ExportDeclaration: {
          minProperties: 5,
          multiline: false,
        },
      }],
    },
  },

  typescript: {
    overrides: {
      'ts/no-unused-expressions': 'off',
      'style/type-annotation-spacing': ['error', {
        after: true,
      }],
      'ts/array-type': ['error', {
        default: 'generic',
        readonly: 'generic',
      }],
      'ts/member-ordering': [
        'error',
        {
          default: {
            optionalityOrder: 'required-first',
          },
        },
      ],
    },
  },

  vue: {
    overrides: {
      'vue/static-class-names-order': 'off',
      'vue/require-explicit-emits': 'off',
      'vue/block-order': [
        'error',
        {
          order: ['template', 'script', 'style'],
        },
      ],
      'vue/no-v-text-v-html-on-component': 'warn',
      'vue/component-name-in-template-casing': [
        'error',
        'PascalCase',
        {
          registeredComponentsOnly: false,
        },
      ],
    },
  },
},

// [promise] - https://github.com/eslint-community/eslint-plugin-promise
pluginPromise.configs['flat/recommended'],

// JSON ignore
{
  files: [
    'i18n/**/*.json',
    'app/content/*.json',
    'package.json',
  ],
  rules: {
    'style/max-len': 'off',
    'no-irregular-whitespace': 'off',
    'jsonc/no-multi-str': 'off',
  },
},

// Nuxt specific
{
  files: [
    'server/**/*.ts',
    'middleware/*.ts',
    'plugins/*.ts',
  ],
  rules: {
    'import/no-default-export': 'off',
  },
},

// Icons
{
  files: [
    'assets/icons/**/*.vue',
    'components/icons/**/*.vue',
  ],
  rules: {
    'style/max-len': 'off',
  },
},

// Config files ignore
{
  files: ['**/*.config.{ts,js,mjs}'],
  rules: {
    'import/no-default-export': 'off',
  },
},
// Global ignore
{
  ignores: [
    '*.md',
    '**/*.md',
    '.data/',
  ],
}))
