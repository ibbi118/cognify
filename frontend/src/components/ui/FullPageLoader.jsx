const FullPageLoader = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-base">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-2 border-border border-t-accent rounded-full animate-spin" />
        <p className="text-muted text-sm">Loading Cognify...</p>
      </div>
    </div>
  )
}

export default FullPageLoader
