import Spinner from './Spinner'

const Button = ({
  children,
  variant = 'primary',
  isLoading = false,
  className = '',
  ...props
}) => {
  const variantClass = variant === 'primary' ? 'btn-primary' : 'btn-ghost'

  return (
    <button
      className={`${variantClass} flex items-center justify-center gap-2 ${className}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading && <Spinner size="sm" />}
      {children}
    </button>
  )
}

export default Button
