import { useState, useEffect } from 'react'
import { useSocket } from '../contexts/SocketIOContext.jsx'
export function useChat() {
  const { socket } = useSocket()
  const [messages, setMessages] = useState([])

  useEffect(() => {
    if (!socket) return
    function receiveMessage(message) {
      setMessages((messages) => [...messages, message])
    }
    socket.on('recipe.added', receiveMessage)
    return () => {
      socket.off('recipe.added', receiveMessage)
    }
  }, [socket])
  function sendMessage(message) {
    if (!socket) return
    socket.emit('recipe.added', message)
  }
  return { messages, sendMessage }
}
