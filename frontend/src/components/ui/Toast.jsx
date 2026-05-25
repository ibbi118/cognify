import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { clearToast } from '../../redux/slices/uiSlice'

const Toast = () => {
  const dispatch = useDispatch()
  const toast = useSelector((s) => s.ui.toast)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => dispatch(clearToast()), 3500)
    return () => clearTimeout(timer)
  }, [toast, dispatch])

  if (!toast) return null

  const colorMap = {
    success: 'border-accent text-accent',
    error: 'border-red-500 text-red-400',
    info: 'border-border text-light',
  }

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 bg-surface border rounded-lg px-4 py-3 text-sm max-w-xs shadow-lg ${
        colorMap[toast.type] || colorMap.info
      }`}
    >
      {toast.message}
    </div>
  )
}

export default Toast
