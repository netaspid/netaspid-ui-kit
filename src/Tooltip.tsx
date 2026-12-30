import { useId, useState, type ReactNode } from 'react'

export interface TooltipProps {
  children: ReactNode
  content: ReactNode
}

export function Tooltip({ children, content }: TooltipProps) {
  const id = useId()
  const [visible, setVisible] = useState(false)
  return (
    <span className="ns-tooltip"
      onMouseEnter={() => setVisible(true)} onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)} onBlur={() => setVisible(false)}
      onKeyDown={event => {
        if (event.key === 'Escape' && visible) {
          event.stopPropagation()
          setVisible(false)
        }
      }}>
      <button type="button" aria-describedby={id}>{children}</button>
      <span role="tooltip" id={id} hidden={!visible}>{content}</span>
    </span>
  )
}
