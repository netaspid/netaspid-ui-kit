import type { LinkProps } from './types'

/** Navigate to a URL with an optional icon. */
export function Link({ icon, children, className = '', ...props }: LinkProps) {
  return (
    <a {...props} className={`ns-link ${className}`.trim()}>
      {icon && <span aria-hidden="true">{icon}</span>}
      {children}
    </a>
  )
}
