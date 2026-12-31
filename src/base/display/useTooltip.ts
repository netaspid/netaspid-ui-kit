import { useId, useLayoutEffect, useState } from 'react'

export function useTooltip() {
  const id = useId()
  const [visible, setVisible] = useState(false)
  useLayoutEffect(() => {
    if (!visible) return
    const hide = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setVisible(false)
      }
    }
    document.addEventListener('keydown', hide)
    return () => document.removeEventListener('keydown', hide)
  }, [visible])
  const onKeyDown = (event: React.KeyboardEvent<HTMLSpanElement>) => {
    if (event.key === 'Escape' && visible) {
      event.stopPropagation()
      setVisible(false)
    }
  }
  return { id, visible, setVisible, onKeyDown }
}
