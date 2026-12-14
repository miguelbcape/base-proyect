import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
const workspaceRoot = fileURLToPath(new URL('../..', import.meta.url))

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, workspaceRoot, '')
  const apiPort = Number(env.API_PORT || 3000)
  const webPort = Number(env.WEB_PORT || 5173)

  return {
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] })
    ],
    envDir: workspaceRoot,
    cacheDir: resolve(workspaceRoot, 'node_modules/.cache/vite-web'),
    server: {
      port: webPort,
      proxy: {
        '/api': {
          target: `http://localhost:${apiPort}`,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
    preview: {
      port: webPort,
    },
  }
})
