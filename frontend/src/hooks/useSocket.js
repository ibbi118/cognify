import { useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { initSocket, disconnectSocket, getSocket } from '../socket/socketManager'
import {
  appendStreamChunk,
  finalizeStream,
  appendSocketMessage,
  updateChatTitle,
} from '../redux/slices/chatSlice'

export const useSocket = () => {
  const dispatch = useDispatch()
  const token = useSelector((s) => s.auth.token)
  const isAuthenticated = useSelector((s) => s.auth.isAuthenticated)
  const listenersAttached = useRef(false)

  useEffect(() => {
    if (!isAuthenticated || !token) return

    const socket = initSocket(token)

    if (!listenersAttached.current) {
      listenersAttached.current = true

      // Streaming support
      socket.on('ai:chunk', (chunk) => {
        dispatch(appendStreamChunk(chunk))
      })

      socket.on('ai:done', () => {
        dispatch(finalizeStream())
      })

      // Full message received (non-streaming)
      socket.on('message:new', (msg) => {
        dispatch(appendSocketMessage(msg))
      })

      // AI title update
      socket.on('chat:title', ({ chatId, title }) => {
        dispatch(updateChatTitle({ chatId, title }))
      })
    }

    return () => {
      // Don't disconnect on re-render — only on auth logout
    }
  }, [isAuthenticated, token, dispatch])

  // Cleanup on logout
  useEffect(() => {
    if (!isAuthenticated) {
      disconnectSocket()
      listenersAttached.current = false
    }
  }, [isAuthenticated])

  return getSocket()
}
