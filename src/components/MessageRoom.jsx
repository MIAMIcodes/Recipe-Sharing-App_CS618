import { useChat } from '../hooks/useChat.js'
import { RecipeMessage } from './RecipeMessage.jsx'
export function MessageRoom() {
  const { messages } = useChat()
  if (messages.length === 0) return null
  return (
    <div
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        maxWidth: '350px',
      }}
    >
      {messages.map((message, index) => (
        <RecipeMessage key={index} {...message} />
      ))}
    </div>
  )
}
