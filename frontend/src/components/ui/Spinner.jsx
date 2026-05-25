const Spinner = ({ size = 'sm', className = '' }) => {
  const sizes = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-8 h-8' }
  return (
    <div
      className={`${sizes[size] || sizes.sm} border-2 border-border border-t-accent rounded-full animate-spin ${className}`}
    />
  )
}

export default Spinner
