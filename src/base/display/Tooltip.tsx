import { cloneElement, isValidElement } from 'react'
import type { TooltipProps } from './types'
import { useTooltip } from './useTooltip'

/** Show supporting content on hover or focus. */
export function Tooltip(props: TooltipProps) {
  const { children, content } = props
  const { id, visible, setVisible, onKeyDown } = useTooltip()
  return (
    <span
      className="ns-tooltip"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
      onKeyDown={onKeyDown}
    >
      {isValidElement<{ 'aria-describedby'?: string }>(children) ? (
        cloneElement(children, {
          'aria-describedby': [children.props['aria-describedby'], id].filter(Boolean).join(' '),
        })
      ) : (
        <button type="button" className="ns-tooltip-trigger" aria-describedby={id}>
          {children}
        </button>
      )}
      <span role="tooltip" id={id} hidden={!visible}>
        {content}
      </span>
    </span>
  )
}
