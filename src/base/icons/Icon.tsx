import { createElement } from 'react'
import { shapes, type Shape } from './geometry'
import type { IconProps } from './types'

function draw([tag, props, children]: Shape, key: number): React.ReactElement {
  return createElement(tag, { ...props, key }, children?.map(draw))
}

/** Display a catalog icon. */
export function Icon({ name, size = 24, label, contour, className = '', ...props }: IconProps) {
  const path = shapes[name]
  if (!path) return null

  return (
    <svg
      {...props}
      className={`ns-icon ${className}`.trim()}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={!label}
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={
        props.strokeWidth ?? (size <= 16 ? 'var(--ui-icon-strokeSmall, 1.8)' : 'var(--ui-icon-stroke, 1.7)')
      }
      strokeLinecap={contour === 'sharp' ? 'butt' : 'round'}
      strokeLinejoin={contour === 'sharp' ? 'miter' : 'round'}
    >
      {path.map(draw)}
    </svg>
  )
}
