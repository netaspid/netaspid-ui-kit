import type { ComponentPropsWithRef, MouseEvent, ReactNode } from 'react'
import { playButtonFeedback } from './buttonFeedback'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'

export interface ButtonProps extends ComponentPropsWithRef<'button'> {
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: ReactNode
  iconPosition?: 'leading' | 'trailing'
  loading?: boolean
}

export function Button({
  variant = 'primary',
  size,
  type = 'button',
  className = '',
  icon,
  iconPosition = 'leading',
  disabled = false,
  loading = false,
  children,
  onClick,
  ...props
}: ButtonProps) {
  const busy = loading && !disabled

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (busy) {
      event.preventDefault()
      event.stopPropagation()
      return
    }

    playButtonFeedback(event)
    onClick?.(event)
  }

  return (
    <button
      {...props}
      type={type}
      disabled={disabled}
      aria-busy={busy || props['aria-busy']}
      aria-disabled={busy || props['aria-disabled']}
      onClick={handleClick}
      className={`ns-button ns-button--${variant} ns-button--${size ?? 'auto'} ${className}`.trim()}
    >
      {(icon || busy) && (
        <span className={`ns-button__icon ns-button__icon--${iconPosition}`} aria-hidden="true">
          {busy ? <span className="ns-button__spinner" /> : icon}
        </span>
      )}
      {children}
    </button>
  )
}
