import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchChatHistory, setActiveChat, startNewChat, deleteChat } from '../../redux/slices/chatSlice'
import { logout } from '../../redux/slices/authSlice'
import { setMobileSidebarOpen } from '../../redux/slices/uiSlice'
import { useNavigate } from 'react-router-dom'
import Spinner from '../ui/Spinner'
import ChatListItem from './ChatListItem'

const Sidebar = ({ mobile = false }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { chats, activeChatId, isLoading } = useSelector((s) => s.chat)
  const { user } = useSelector((s) => s.auth)

  useEffect(() => {
    dispatch(fetchChatHistory())
  }, [dispatch])

  const handleNewChat = () => {
    dispatch(startNewChat())
    if (mobile) dispatch(setMobileSidebarOpen(false))
  }

  const handleSelectChat = (id) => {
    dispatch(setActiveChat(id))
    if (mobile) dispatch(setMobileSidebarOpen(false))
  }

  const handleDelete = (e, id) => {
    e.stopPropagation()
    dispatch(deleteChat(id))
  }

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <aside className="flex flex-col h-full bg-base border-r border-border w-64 flex-shrink-0">
      {/* Logo + New chat */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 bg-accent rounded-md flex items-center justify-center flex-shrink-0">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1L11 3.5V8.5L6 11L1 8.5V3.5L6 1Z" fill="#222222" />
            </svg>
          </div>
          <span className="font-semibold text-white tracking-tight">Cognify</span>
        </div>

        <button
          onClick={handleNewChat}
          className="flex items-center gap-2 w-full px-3 py-2 rounded-lg border border-border hover:border-accent hover:text-accent text-muted text-sm transition-all duration-150 group"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M7 2v10M2 7h10" strokeLinecap="round" />
          </svg>
          New chat
        </button>
      </div>

      {/* Chat list */}
      <div className="flex-1 overflow-y-auto py-2">
        {isLoading ? (
          <div className="flex justify-center py-8">
            <Spinner />
          </div>
        ) : chats.length === 0 ? (
          <div className="px-4 py-8 text-center">
            <p className="text-muted text-xs">No chats yet</p>
            <p className="text-muted text-xs mt-1">Start a new conversation above</p>
          </div>
        ) : (
          <div className="px-2 flex flex-col gap-0.5">
            {chats.map((chat) => (
              <ChatListItem
                key={chat._id}
                chat={chat}
                isActive={activeChatId === chat._id}
                onSelect={() => handleSelectChat(chat._id)}
                onDelete={(e) => handleDelete(e, chat._id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* User info + logout */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-base text-xs font-semibold">
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-medium truncate">{user?.name}</p>
            <p className="text-muted text-xs truncate">{user?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            title="Logout"
            className="text-muted hover:text-white transition-colors duration-150 flex-shrink-0"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2H3a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3M10 11l4-4-4-4M14 8H6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
