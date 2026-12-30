import type { ComponentPropsWithRef, MouseEvent, ReactNode } from 'react'
import { playButtonFeedback } from './buttonFeedback'

/** Available visual treatments for a button. */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
/** Explicit heights from 20 to 64 pixels. */
export type ButtonSize = '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'

/** Props for Button. */
export interface ButtonProps extends ComponentPropsWithRef<'button'> {
  /** Visual treatment. Defaults to primary. */
  variant?: ButtonVariant
  /** Control height. The current density sets the default. */
  size?: ButtonSize
  /** Icon displayed with the label. */
  icon?: ReactNode
  /** Icon placement relative to the label. Defaults to leading. */
  iconPosition?: 'leading' | 'trailing'
  /** Show a spinner and suppress activation while preserving focus. */
  loading?: boolean
}

/** Trigger an action with optional icon and loading feedback. */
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
