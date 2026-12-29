import { join } from 'node:path'
import { defineConfig } from '@ikaros-cli/ikaros'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { detect } from 'detect-port'
import { mainExternals } from '../../tools/build/configs/externals.ts'
import config from './config/index.ts'

const app = import.meta.dirname
const renderer = join(app, 'src/renderer')

export default defineConfig(async ({ command, env }) => {
  const { PLATFORM, MODE, ...userConfig } = env
  const web = PLATFORM === 'web'
  const server = command === 'server'
  const port = config.dev.port || 9080

  // 业务环境保留在 __CONFIG__，构建工具始终按命令选择开发或生产模式。
  process.env.NODE_ENV = server ? 'development' : 'production'

  return {
    dev: { host: '127.0.0.1', port: server ? await detect(port) : port },
    output: { dir: 'dist/web', base: server ? '/' : './' },
    source: {
      alias: {
        '@main': join(app, 'src/main'),
        '@config': join(app, 'config'),
        '@renderer': renderer,
        '@store': join(renderer, 'store/modules'),
      },
      define: {
        'process.env.userConfig': userConfig,
        __CONFIG__: userConfig,
        __ISWEB__: Number(web),
      },
    },
    electron: {
      main: { filename: 'main.cjs', externals: mainExternals },
      preload: {
        output: 'dist/electron/main',
        filename: 'preload.cjs',
        externals: mainExternals,
        entries: { preload: 'src/preload/index.ts' },
      },
      build: { debug: config.dev.controlledRestart },
    },
    bundle: {
      adapter: 'vite',
      vite: {
        plugins: [vueJsx(), vue()],
        config: {
          root: renderer,
          envDir: join(app, 'env'),
          appType: 'spa',
          build: { emptyOutDir: true, target: 'esnext', cssCodeSplit: false },
        },
      },
    },
  }
})
