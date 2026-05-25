import { useDispatch } from 'react-redux'
import { sendMessage } from '../../redux/slices/chatSlice'

const SUGGESTIONS = [
  'Explain quantum computing in simple terms',
  'Write a Python script to sort a list of dictionaries',
  'What are the best practices for REST API design?',
  'Help me debug my JavaScript async/await code',
]

const EmptyChat = () => {
  const dispatch = useDispatch()

  const handleSuggestion = (text) => {
    dispatch(sendMessage({ message: text, chatId: null }))
  }

  return (
    <div className="flex flex-col items-center justify-center h-full px-4 py-16">
      <div className="w-12 h-12 bg-surface border border-border rounded-xl flex items-center justify-center mb-5">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 2L20 6.5V15.5L11 20L2 15.5V6.5L11 2Z" stroke="#89E900" strokeWidth="1.5" fill="none" />
        </svg>
      </div>

      <h2 className="text-white text-xl font-semibold mb-2">How can I help you today?</h2>
      <p className="text-muted text-sm mb-10 text-center max-w-sm">
        Ask me anything — code, questions, analysis, or just a conversation.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-xl">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => handleSuggestion(s)}
            className="text-left px-4 py-3 bg-surface border border-border rounded-xl text-sm text-muted hover:text-white hover:border-accent transition-all duration-150"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}

export default EmptyChat
