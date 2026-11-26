import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  // GitHub Pages serves this project at /Anil-Portfolio/.
  // Normal dev/build stays at "/" for local use.
  base: mode === 'pages' ? '/Anil-Portfolio/' : '/',
  server: {
    host: true,
    port: 5173,
  },
}))
