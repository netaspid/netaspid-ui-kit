import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [{
    name: 'browser-entry',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'browser.js',
        source: "import './styles.css'\nexport * from './index.js'\n",
      })
    },
  }],
  build: {
    lib: { entry: 'library.ts', formats: ['es'], fileName: 'index', cssFileName: 'styles' },
    rollupOptions: { external: ['react', 'react/jsx-runtime'] },
  },
})
