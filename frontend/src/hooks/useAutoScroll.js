import { useEffect, useRef } from 'react'

export const useAutoScroll = (dependency) => {
  const bottomRef = useRef(null)

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [dependency])

  return bottomRef
}
