// The full eslint-config-next preset loads typescript-eslint, which does not support TypeScript 7 yet,
// so its Next.js, hooks and accessibility rules are used directly with Next's own parser.
import next from '@next/eslint-plugin-next'
import hooks from 'eslint-plugin-react-hooks'
import a11y from 'eslint-plugin-jsx-a11y'
import nextParser from 'eslint-config-next/parser'

// Next's parser returns a scope manager from before ESLint 10; without it ESLint builds its own.
const parser = {
  ...nextParser,
  parseForESLint: (code, options) => ({ ...nextParser.parseForESLint(code, options), scopeManager: undefined }),
}

const config = [
  { ignores: ['.next/**', 'next-env.d.ts', '.claude/**'] },
  {
    files: ['**/*.{js,mjs,ts,tsx}'],
    plugins: { '@next/next': next, 'react-hooks': hooks, 'jsx-a11y': a11y },
    languageOptions: { parser, parserOptions: { requireConfigFile: false, sourceType: 'module', babelOptions: { presets: ['next/babel'], caller: { supportsTopLevelAwait: true } } } },
    rules: { ...next.configs.recommended.rules, ...next.configs['core-web-vitals'].rules, ...hooks.configs.recommended.rules, ...a11y.configs.recommended.rules,
      // A scrolling table region must be focusable so it can be scrolled from the keyboard.
      'jsx-a11y/no-noninteractive-tabindex': ['error', { tags: [], roles: ['region'] }],
    },
  },
]

export default config
