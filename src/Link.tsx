import type { ComponentPropsWithRef, ReactNode } from 'react'
/** Props for Link. */
export interface LinkProps extends ComponentPropsWithRef<'a'> {
  /** Link destination. */
  href: string
  /** Icon displayed with the label. */
  icon?: ReactNode
}
/** Navigate to a URL with an optional icon. */
export function Link({ icon, children, className = '', ...props }: LinkProps) {
  return (
    <a {...props} className={`ns-link ${className}`.trim()}>
      {icon && <span aria-hidden="true">{icon}</span>}
      {children}
    </a>
  )
}
