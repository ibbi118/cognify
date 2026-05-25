import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchChatMessages } from '../../redux/slices/chatSlice'
import MessageBubble from './MessageBubble'
import StreamingMessage from './StreamingMessage'
import MessageInput from './MessageInput'
import EmptyChat from './EmptyChat'
import Spinner from '../ui/Spinner'
import { useAutoScroll } from '../../hooks/useAutoScroll'

const ChatWindow = () => {
  const dispatch = useDispatch()
  const {
    messages,
    isStreaming,
    streamingContent,
    activeChatId,
    isSending,
    isLoadingMessages,
    error,
  } = useSelector((s) => s.chat)

  const bottomRef = useAutoScroll([messages.length, streamingContent])

  // Fetch messages whenever active chat changes
  useEffect(() => {
    if (activeChatId) {
      dispatch(fetchChatMessages(activeChatId))
    }
  }, [activeChatId, dispatch])

  // No chat selected — show welcome screen
  if (!activeChatId) {
    return (
      <div className="flex flex-col flex-1 min-h-0">
        <div className="flex-1 overflow-y-auto">
          <EmptyChat />
        </div>
        <MessageInput />
      </div>
    )
  }

  // Loading messages for selected chat
  if (isLoadingMessages) {
    return (
      <div className="flex flex-col flex-1 min-h-0">
        <div className="flex-1 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <Spinner size="md" />
            <p className="text-muted text-sm">Loading messages...</p>
          </div>
        </div>
        <MessageInput />
      </div>
    )
  }

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="flex-1 overflow-y-auto">
        {/* Chat has no messages yet */}
        {messages.length === 0 && !isSending && !isStreaming ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <p className="text-muted text-sm">Send a message to start the conversation</p>
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto px-4 pt-6 pb-2">
            {messages.map((msg) => (
              <MessageBubble key={msg._id} message={msg} />
            ))}

            {/* Show streaming response OR typing indicator while sending */}
            {(isStreaming || isSending) && (
              <StreamingMessage content={streamingContent} />
            )}

            {/* Error state */}
            {error && (
              <div className="flex justify-center my-3">
                <p className="text-red-400 text-xs bg-red-500 bg-opacity-10 border border-red-500 border-opacity-20 rounded-lg px-3 py-2">
                  {error}
                </p>
              </div>
            )}

            <div ref={bottomRef} />
          </div>
        )}
      </div>

      <MessageInput />
    </div>
  )
}

export default ChatWindow
