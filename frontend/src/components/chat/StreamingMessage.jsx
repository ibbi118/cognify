import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

// Reuse same markdown components as MessageBubble (inline import to avoid circular)
const StreamingMarkdown = ({ content }) => (
  <ReactMarkdown
    remarkPlugins={[remarkGfm]}
    components={{
      h1: ({ children }) => <h1 className="text-xl font-semibold text-white mt-5 mb-2">{children}</h1>,
      h2: ({ children }) => <h2 className="text-lg font-semibold text-white mt-4 mb-2">{children}</h2>,
      h3: ({ children }) => <h3 className="text-base font-semibold text-white mt-3 mb-1.5">{children}</h3>,
      p: ({ children }) => <p className="text-light text-sm leading-relaxed mb-3 last:mb-0">{children}</p>,
      strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
      em: ({ children }) => <em className="italic text-light">{children}</em>,
      ul: ({ children }) => <ul className="list-none my-2 space-y-1.5 pl-1">{children}</ul>,
      ol: ({ children }) => <ol className="list-decimal list-inside my-2 space-y-1.5 pl-1">{children}</ol>,
      li: ({ children }) => (
        <li className="text-sm text-light leading-relaxed flex gap-2">
          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
          <span>{children}</span>
        </li>
      ),
      code: ({ inline, className, children }) => {
        if (inline) {
          return (
            <code className="font-mono text-xs bg-base border border-border rounded px-1.5 py-0.5 text-accent">
              {children}
            </code>
          )
        }
        const lang = className?.replace('language-', '') || ''
        return (
          <div className="my-3 rounded-xl overflow-hidden border border-border">
            {lang && (
              <div className="px-4 py-2 bg-surface border-b border-border">
                <span className="text-xs text-muted font-mono">{lang}</span>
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
      blockquote: ({ children }) => (
        <blockquote className="border-l-2 border-accent pl-4 my-3 text-muted italic text-sm">
          {children}
        </blockquote>
      ),
      a: ({ href, children }) => (
        <a href={href} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">
          {children}
        </a>
      ),
      table: ({ children }) => (
        <div className="my-3 overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">{children}</table>
        </div>
      ),
      thead: ({ children }) => <thead className="bg-surface border-b border-border">{children}</thead>,
      tbody: ({ children }) => <tbody>{children}</tbody>,
      tr: ({ children }) => <tr className="border-b border-border last:border-0">{children}</tr>,
      th: ({ children }) => <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted uppercase tracking-wide">{children}</th>,
      td: ({ children }) => <td className="px-4 py-2.5 text-sm text-light">{children}</td>,
    }}
  >
    {content}
  </ReactMarkdown>
)

const StreamingMessage = ({ content }) => {
  return (
    <div className="flex gap-3 mb-6">
      {/* AI Avatar */}
      <div className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center bg-surface border border-border mt-0.5">
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
          <path d="M6.5 1L12 4V9L6.5 12L1 9V4L6.5 1Z" stroke="#89E900" strokeWidth="1.2" fill="none" />
        </svg>
      </div>

      <div className="max-w-[80%] md:max-w-[75%] text-sm text-light leading-relaxed">
        {content ? (
          <>
            <StreamingMarkdown content={content} />
            {/* Blinking cursor at end */}
            <span className="inline-block w-0.5 h-4 bg-accent align-middle ml-0.5 animate-pulse" />
          </>
        ) : (
          /* Typing dots before content starts */
          <div className="flex items-center gap-1 py-2">
            <span className="w-1.5 h-1.5 bg-muted rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-1.5 h-1.5 bg-muted rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-1.5 h-1.5 bg-muted rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        )}
      </div>
    </div>
  )
}

export default StreamingMessage
