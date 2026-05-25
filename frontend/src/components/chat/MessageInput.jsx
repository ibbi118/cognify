import { useState, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { sendMessage } from '../../redux/slices/chatSlice'

const MessageInput = () => {
  const dispatch = useDispatch()
  const { activeChatId, isSending, isStreaming } = useSelector((s) => s.chat)
  const [value, setValue] = useState('')
  const textareaRef = useRef(null)

  const isDisabled = isSending || isStreaming

  const handleSubmit = async (e) => {
    e?.preventDefault()
    const trimmed = value.trim()
    if (!trimmed || isDisabled) return

    setValue('')
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }

    await dispatch(sendMessage({ message: trimmed, chatId: activeChatId }))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const handleInput = (e) => {
    const ta = e.target
    ta.style.height = 'auto'
    ta.style.height = Math.min(ta.scrollHeight, 180) + 'px'
    setValue(ta.value)
  }

  return (
    <div className="border-t border-border bg-base px-4 py-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-end gap-3 bg-surface border border-border rounded-xl px-4 py-3 focus-within:border-accent transition-colors duration-150">
          <textarea
            ref={textareaRef}
            value={value}
            onInput={handleInput}
            onKeyDown={handleKeyDown}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Message Cognify..."
            rows={1}
            disabled={isDisabled}
            className="flex-1 bg-transparent text-white placeholder-muted text-sm resize-none outline-none leading-relaxed max-h-44 overflow-y-auto disabled:opacity-50"
          />

          <button
            onClick={handleSubmit}
            disabled={!value.trim() || isDisabled}
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-accent disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 transition-opacity duration-150"
          >
            {isSending || isStreaming ? (
              <div className="w-3.5 h-3.5 border-2 border-base border-t-transparent rounded-full animate-spin" />
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M13 1L6 8M13 1L9 13L6 8M13 1L1 5L6 8" stroke="#222222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </button>
        </div>

        <p className="text-center text-muted text-xs mt-2.5">
          Press <kbd className="font-mono bg-surface border border-border px-1 py-0.5 rounded text-xs">Enter</kbd> to send,{' '}
          <kbd className="font-mono bg-surface border border-border px-1 py-0.5 rounded text-xs">Shift+Enter</kbd> for new line
        </p>
      </div>
    </div>
  )
}

export default MessageInput
