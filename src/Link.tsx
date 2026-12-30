import type { ComponentPropsWithRef, ReactNode } from 'react'
export interface LinkProps extends ComponentPropsWithRef<'a'> {
  href: string
  icon?: ReactNode
}
export function Link({ icon, children, className = '', ...props }: LinkProps) {
  return (
    <a {...props} className={`ns-link ${className}`.trim()}>
      {icon && <span aria-hidden="true">{icon}</span>}
      {children}
    </a>
  )
}
