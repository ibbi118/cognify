import { useState } from 'react'

const ChatListItem = ({ chat, isActive, onSelect, onDelete }) => {
  const [showDelete, setShowDelete] = useState(false)

  const title = chat.title || 'New Chat'

  return (
    <div
      className={`sidebar-item ${isActive ? 'active' : ''}`}
      onClick={onSelect}
      onMouseEnter={() => setShowDelete(true)}
      onMouseLeave={() => setShowDelete(false)}
    >
      {/* Chat icon */}
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="flex-shrink-0"
      >
        <path
          d="M2 2h10a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H5l-3 2V3a1 1 0 0 1 1-1Z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <span className="flex-1 truncate">{title}</span>

      {/* Delete button */}
      {showDelete && (
        <button
          onClick={onDelete}
          className="text-muted hover:text-red-400 transition-colors duration-100 flex-shrink-0"
          title="Delete chat"
        >
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M2 3h9M5 3V2h3v1M3 3l.7 8h5.6L10 3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
    </div>
  )
}

export default ChatListItem
