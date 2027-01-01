import net from 'node:net'
import { readFileSync } from 'fs'
import { isExistsMethod, getFilePath, isHTMLFile } from './utils.ts'
import { HTTP_ERRORS } from './error.ts'

export const server = net.createServer((socket: net.Socket) => {
  socket.setTimeout(30000)

  socket.on('data', (chunk) => {
    const convertedValue = chunk.toString('ascii').trim()

    if (!isExistsMethod(convertedValue)) {
      socket.emit('error', new Error(HTTP_ERRORS.BAD_REQUEST))
      socket.destroy()
      return
    }

    const path = getFilePath(convertedValue)

    if (!isHTMLFile(path)) {
      socket.emit('error', new Error(HTTP_ERRORS.NOT_FOUND))
      socket.destroy()
      return
    }
    
    try {
      socket.write(readFileSync(path), 'binary')
    } catch {
      socket.emit('error', new Error(HTTP_ERRORS.CONNECTION_ERROR))
    } finally {
      socket.destroy()
    }
  })

  socket.on('error', (error) => {
    console.error(error.message)
  })

  socket.on('timeout', () => {
    socket.end('Connection timeout')
  })

  socket.on('close', () => {
    console.log('Connection is closed')
  })
})
