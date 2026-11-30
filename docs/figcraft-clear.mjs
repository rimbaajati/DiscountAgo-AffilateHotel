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
const send = (o) => proc.stdin.write(JSON.stringify(o) + '\n')
send({
  jsonrpc: '2.0',
  id: 1,
  method: 'initialize',
  params: {
    protocolVersion: '2025-06-18',
    capabilities: {},
    clientInfo: { name: 'clear', version: '1' },
  },
})
await new Promise((r) => setTimeout(r, 1600))
send({ jsonrpc: '2.0', method: 'notifications/initialized' })
send({
  jsonrpc: '2.0',
  id: 2,
  method: 'tools/call',
  params: { name: 'run_command', arguments: { command: 'edit.delete', params: { ids: [392] } } },
})
await new Promise((r) => setTimeout(r, 2200))
console.log((res.find((r) => r.id === 2)?.result?.content?.[0]?.text ?? 'none').slice(0, 120))
proc.kill()
