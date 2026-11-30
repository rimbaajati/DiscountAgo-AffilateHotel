import { spawn } from 'node:child_process'
import { readFile } from 'node:fs/promises'
const token = (
  await readFile('C:\\Users\\HP\\AppData\\Roaming\\FigCraft\\control\\7979.token', 'utf8')
).trim()
const proc = spawn(
  'C:\\Program Files\\ArtCraft\\FigCraft\\figcraft-cli.exe',
  ['mcp', '--attach', '7979'],
  { stdio: ['pipe', 'pipe', 'pipe'], env: { ...process.env, FIGCRAFT_CONTROL_TOKEN: token } },
)
let buf = ''
const res = []
proc.stdout.on('data', (d) => {
  buf += d.toString()
  let i
  while ((i = buf.indexOf('\n')) >= 0) {
    const l = buf.slice(0, i).trim()
    buf = buf.slice(i + 1)
    if (l) {
      try {
        res.push(JSON.parse(l))
      } catch {}
    }
  }
})
let seq = 0
const send = (o) => {
  const id = ++seq
  proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, ...o }) + '\n')
  return id
}
const waitFor = async (id, ms = 20000) => {
  const s = Date.now()
  while (Date.now() - s < ms) {
    const h = res.find((m) => m.id === id)
    if (h) return h
    await new Promise((r) => setTimeout(r, 150))
  }
  return { timeout: true }
}
const call = async (name, args) => {
  const id = send({ method: 'tools/call', params: { name, arguments: args } })
  const r = await waitFor(id)
  const t = r?.result?.content?.[0]?.text
  return t ? JSON.parse(t) : r
}

send({
  method: 'initialize',
  params: {
    protocolVersion: '2025-06-18',
    capabilities: {},
    clientInfo: { name: 'verify', version: '1' },
  },
})
await new Promise((r) => setTimeout(r, 1800))
proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n')

const mExp = await call('export', {
  ids: [775],
  format: 'png',
  path: 'D:\\\\laragon\\\\www\\\\affiliate-hotel\\\\docs\\\\figcraft-mobile.png',
  scale: 1,
})
const dExp = await call('export', {
  ids: [580],
  format: 'png',
  path: 'D:\\\\laragon\\\\www\\\\affiliate-hotel\\\\docs\\\\figcraft-desktop.png',
  scale: 0.5,
})
console.log('export mobile:', JSON.stringify(mExp).slice(0, 120))
console.log('export desktop:', JSON.stringify(dExp).slice(0, 120))

const doc = await call('inspect_document', {
  depth: 4,
  fields: ['name', 'type', 'absoluteBounds', 'children'],
})
const parsed = JSON.parse(JSON.stringify(doc))
for (const root of parsed.pages[0].children.filter(
  (c) => c.name.startsWith('Mobile \u2013') || c.name.startsWith('Web \u2013'),
)) {
  const problems = []
  const walk = (node, path) => {
    const kids = node.children ?? []
    for (const k of kids) {
      if (k.type === 'TEXT' && node.absoluteBounds && k.absoluteBounds) {
        const pb = node.absoluteBounds,
          b = k.absoluteBounds
        if (b.y + b.height > pb.y + pb.height + 1 || b.x + b.width > pb.x + pb.width + 1)
          problems.push('keluar bingkai: ' + path + ' > ' + k.name)
      }
    }
    for (let i = 0; i < kids.length; i++)
      for (let j = i + 1; j < kids.length; j++) {
        const a = kids[i],
          c = kids[j]
        if (a.type !== 'TEXT' || c.type !== 'TEXT' || !a.absoluteBounds || !c.absoluteBounds)
          continue
        const A = a.absoluteBounds,
          B = c.absoluteBounds
        const oy = Math.min(A.y + A.height, B.y + B.height) - Math.max(A.y, B.y)
        const ox = Math.min(A.x + A.width, B.x + B.width) - Math.max(A.x, B.x)
        if (oy > 2 && ox > 2) problems.push('tabrakan: ' + path + ' > ' + a.name + ' x ' + c.name)
      }
    kids.forEach((k) => walk(k, path + ' > ' + k.name))
  }
  walk(root, root.name)
  console.log('\n' + root.name + ': ' + problems.length + ' masalah')
  console.log([...new Set(problems)].slice(0, 10).join('\n'))
}
proc.kill()
