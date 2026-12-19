import { spawn } from 'node:child_process'

const isWindows = process.platform === 'win32'
const npmCmd = isWindows ? 'npm.cmd' : 'npm'

function startService(name, args) {
  const child = spawn(npmCmd, args, {
    stdio: 'inherit',
    shell: isWindows,
  })
  child.on('exit', (code) => {
    if (code && code !== 0) {
      console.error(`[${name}] exited with code ${code}`)
    }
  })
  return child
}

const backend = startService('backend', ['--prefix', 'backend', 'run', 'dev'])
const frontend = startService('frontend', ['--prefix', 'frontend', 'run', 'dev'])

function shutdown() {
  backend.kill()
  frontend.kill()
  process.exit(0)
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
