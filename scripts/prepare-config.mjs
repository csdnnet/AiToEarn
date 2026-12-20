#!/usr/bin/env node

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

const copies = [
  ['.env.example', '.env'],
  [
    'project/aitoearn-backend/apps/aitoearn-ai/config/config.yaml.example',
    'project/aitoearn-backend/apps/aitoearn-ai/config/config.yaml',
  ],
  [
    'project/aitoearn-backend/apps/aitoearn-server/config/config.yaml.example',
    'project/aitoearn-backend/apps/aitoearn-server/config/config.yaml',
  ],
  [
    'project/aitoearn-web/.env.production.example',
    'project/aitoearn-web/.env.production',
  ],
]

for (const [fromRel, toRel] of copies) {
  const from = path.join(root, fromRel)
  const to = path.join(root, toRel)

  if (!fs.existsSync(from)) {
    console.error(`缺少模板文件: ${fromRel}`)
    process.exitCode = 1
    continue
  }

  if (fs.existsSync(to)) {
    console.log(`已存在，跳过: ${toRel}`)
    continue
  }

  fs.mkdirSync(path.dirname(to), { recursive: true })
  fs.copyFileSync(from, to)
  console.log(`已复制: ${fromRel} -> ${toRel}`)
}

if (process.exitCode) {
  process.exit(process.exitCode)
}

console.log('请编辑复制出来的 .env 和 config.yaml，填入密钥与部署地址后再启动。')
