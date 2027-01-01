import { server } from './http.ts'

export function runServer(hostname: string, port: number) {
  if (!(hostname || port)) {
    return new Error('Missing hostname or port')
  }

  server.listen(port, hostname, () => {
    console.log('Server is run', server.address())
  })

  server.on('error', (error) => {
    console.error('Server error:', error.message)
  })

  server.on('close', () => {
    console.log('Server is closed')
  })
}

runServer('127.0.0.1', 3010)
