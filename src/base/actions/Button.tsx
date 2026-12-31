import { buttonActivation } from './buttonFeedback'
import type { ButtonProps } from './types'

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

  return (
    <button
      {...props}
      type={type}
      disabled={disabled}
      aria-busy={busy || props['aria-busy']}
      aria-disabled={busy || props['aria-disabled']}
      onClick={buttonActivation(busy, onClick)}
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
