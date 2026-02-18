import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const hecUrl = env.VITE_SPLUNK_HEC_URL

  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: hecUrl
        ? {
            '/api/hec': {
              target: hecUrl,
              changeOrigin: true,
              secure: false,
              rewrite: (path) => path.replace(/^\/api\/hec/, ''),
            },
          }
        : undefined,
    },
  }
})
