import { useId, useState, type ReactNode } from 'react'

/** Props for Tooltip. */
export interface TooltipProps {
  /** Content rendered inside the component. */
  children: ReactNode
  /** Tooltip content. */
  content: ReactNode
}

/** Show supporting content on hover or focus. */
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
