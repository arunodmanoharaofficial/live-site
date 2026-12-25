import { defineConfig } from 'eslint/config'
import next from '@next/eslint-plugin-next'
import parser from '@typescript-eslint/parser'
import hooks from 'eslint-plugin-react-hooks'

export default defineConfig({
  files: ['src/**/*.{ts,tsx}'],
  languageOptions: { parser },
  extends: [next.configs['core-web-vitals'], hooks.configs.flat.recommended],
})
