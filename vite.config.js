import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  worker: {
    format: 'es',
  },
  optimizeDeps: {
    // Let @xenova/transformers load its own WASM/onnxruntime-web assets at
    // runtime instead of being pre-bundled — it manages that itself.
    exclude: ['@xenova/transformers'],
  },
})
