/**
 * 清理构建产物
 */
import { deleteAsync } from 'del'
import { resolve } from 'node:path'
import { doneLog } from '../shared/log.ts'

await deleteAsync(
  [
    'apps/desktop/dist/electron/main/*',
    'apps/desktop/dist/electron/renderer/*',
    'apps/desktop/dist/web/*',
    'apps/desktop/build/*',
    '!apps/desktop/build/icons',
    '!apps/desktop/build/lib',
    '!apps/desktop/build/lib/electron-build.*',
    '!apps/desktop/build/icons/icon.*',
  ],
  { cwd: resolve(import.meta.dirname, '../../..') },
)
doneLog(`清理完成`)
