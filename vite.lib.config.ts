import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    lib: { entry: 'library.ts', formats: ['es'], fileName: 'index', cssFileName: 'styles' },
    rollupOptions: { external: ['react', 'react/jsx-runtime'] },
  },
})
