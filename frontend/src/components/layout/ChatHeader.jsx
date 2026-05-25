import { useDispatch, useSelector } from 'react-redux'
import { toggleMobileSidebar } from '../../redux/slices/uiSlice'
import { startNewChat } from '../../redux/slices/chatSlice'

const ChatHeader = () => {
  const dispatch = useDispatch()
  const { chats, activeChatId } = useSelector((s) => s.chat)
  const activeChat = chats.find((c) => c._id === activeChatId)

  return (
    <header className="flex items-center justify-between px-4 py-3 border-b border-border bg-base md:hidden">
      {/* Hamburger */}
      <button
        onClick={() => dispatch(toggleMobileSidebar())}
        className="text-muted hover:text-white transition-colors"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M2 4h14M2 9h14M2 14h14" strokeLinecap="round" />
        </svg>
      </button>

      {/* Current chat title */}
      <span className="text-white text-sm font-medium truncate max-w-[180px]">
        {activeChat?.title || 'Cognify'}
      </span>

      {/* New chat */}
      <button
        onClick={() => dispatch(startNewChat())}
        className="text-muted hover:text-accent transition-colors"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M9 3v12M3 9h12" strokeLinecap="round" />
        </svg>
      </button>
    </header>
  )
}

export default ChatHeader
