import { Link } from 'react-router-dom'

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen bg-base flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-10">
          <div className="w-7 h-7 bg-accent rounded-md flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1L13 4V10L7 13L1 10V4L7 1Z" fill="#222222" />
            </svg>
          </div>
          <span className="font-semibold text-white text-lg tracking-tight">Cognify</span>
        </div>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-white mb-1.5">{title}</h1>
          {subtitle && <p className="text-muted text-sm">{subtitle}</p>}
        </div>

        {/* Card */}
        <div className="bg-surface border border-border rounded-xl p-6">
          {children}
        </div>
      </div>
    </div>
  )
}

export default AuthLayout
