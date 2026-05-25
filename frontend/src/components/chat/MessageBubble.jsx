import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

// Custom component overrides — styled to match Cognify design system
const MarkdownComponents = {
  // Headings
  h1: ({ children }) => (
    <h1 className="text-xl font-semibold text-white mt-5 mb-2 leading-snug">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-lg font-semibold text-white mt-4 mb-2 leading-snug">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-base font-semibold text-white mt-3 mb-1.5 leading-snug">{children}</h3>
  ),
  h4: ({ children }) => (
    <h4 className="text-sm font-semibold text-white mt-3 mb-1">{children}</h4>
  ),

  // Paragraph
  p: ({ children }) => (
    <p className="text-light text-sm leading-relaxed mb-3 last:mb-0">{children}</p>
  ),

  // Bold & italic
  strong: ({ children }) => (
    <strong className="font-semibold text-white">{children}</strong>
  ),
  em: ({ children }) => (
    <em className="italic text-light">{children}</em>
  ),

  // Unordered list
  ul: ({ children }) => (
    <ul className="list-none my-2 space-y-1.5 pl-1">{children}</ul>
  ),
  // Ordered list
  ol: ({ children }) => (
    <ol className="list-decimal list-inside my-2 space-y-1.5 pl-1">{children}</ol>
  ),
  li: ({ children, ordered }) => (
    <li className="text-sm text-light leading-relaxed flex gap-2">
      {!ordered && (
        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
      )}
      <span>{children}</span>
    </li>
  ),

  // Inline code
  code: ({ inline, className, children }) => {
    if (inline) {
      return (
        <code className="font-mono text-xs bg-base border border-border rounded px-1.5 py-0.5 text-accent">
          {children}
        </code>
      )
    }
    // Extract language from className (e.g. "language-js")
    const lang = className?.replace('language-', '') || ''
    return (
      <div className="my-3 rounded-xl overflow-hidden border border-border">
        {lang && (
          <div className="flex items-center justify-between px-4 py-2 bg-surface border-b border-border">
            <span className="text-xs text-muted font-mono">{lang}</span>
            <CopyButton text={String(children)} />
          </div>
        )}
        <pre className="bg-base overflow-x-auto p-4">
          <code className="font-mono text-xs text-light leading-relaxed whitespace-pre">
            {children}
          </code>
        </pre>
      </div>
    )
  },

  // Blockquote
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-accent pl-4 my-3 text-muted italic text-sm">
      {children}
    </blockquote>
  ),

  // Horizontal rule
  hr: () => <hr className="border-border my-4" />,

  // Links
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-accent underline underline-offset-2 hover:opacity-80 transition-opacity"
    >
      {children}
    </a>
  ),

  // Tables (GFM)
  table: ({ children }) => (
    <div className="my-3 overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-surface border-b border-border">{children}</thead>
  ),
  tbody: ({ children }) => <tbody>{children}</tbody>,
  tr: ({ children }) => (
    <tr className="border-b border-border last:border-0 hover:bg-surface transition-colors">
      {children}
    </tr>
  ),
  th: ({ children }) => (
    <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted uppercase tracking-wide">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-4 py-2.5 text-sm text-light">{children}</td>
  ),

  // Images
  img: ({ src, alt }) => (
    <img
      src={src}
      alt={alt}
      className="rounded-lg max-w-full my-3 border border-border"
    />
  ),
}

// Copy to clipboard button for code blocks
const CopyButton = ({ text }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(text).catch(() => {})
  }

  return (
    <button
      onClick={handleCopy}
      className="text-muted hover:text-white transition-colors text-xs flex items-center gap-1"
      title="Copy code"
    >
      <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.3">
        <rect x="4" y="4" width="8" height="8" rx="1.5" />
        <path d="M9 4V2.5A1.5 1.5 0 0 0 7.5 1h-5A1.5 1.5 0 0 0 1 2.5v5A1.5 1.5 0 0 0 2.5 9H4" strokeLinecap="round" />
      </svg>
      Copy
    </button>
  )
}

const MessageBubble = ({ message }) => {
  const isUser = message.role === 'user'

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'} mb-6`}>
      {/* Avatar */}
      <div
        className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-semibold mt-0.5 ${
          isUser
            ? 'bg-accent text-base'
            : 'bg-surface border border-border'
        }`}
      >
        {isUser ? (
          'U'
        ) : (
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path
              d="M6.5 1L12 4V9L6.5 12L1 9V4L6.5 1Z"
              stroke="#89E900"
              strokeWidth="1.2"
              fill="none"
            />
          </svg>
        )}
      </div>

      {/* Bubble */}
      <div
        className={`max-w-[80%] md:max-w-[75%] text-sm leading-relaxed ${
          isUser
            ? 'bg-surface text-white rounded-2xl rounded-tr-sm px-4 py-3'
            : 'text-light'
        }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap">{message.content}</p>
        ) : (
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={MarkdownComponents}
          >
            {message.content || ''}
          </ReactMarkdown>
        )}

        {/* Timestamp */}
        <p
          className={`text-xs mt-1.5 opacity-60 text-muted ${
            isUser ? 'text-right' : 'text-left'
          }`}
        >
          {message.createdAt
            ? new Date(message.createdAt).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })
            : ''}
        </p>
      </div>
    </div>
  )
}

export default MessageBubble
