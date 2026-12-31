import { Icon } from '../icons/Icon'
import { Button } from './Button'
import type { IconButtonProps } from './types'

/** Trigger an action with an accessible icon label. */
export function IconButton({ icon, variant = 'ghost', className = '', title, ...props }: IconButtonProps) {
  return (
    <Button
      {...props}
      title={title ?? props['aria-label']}
      variant={variant}
      className={`ns-icon-button ${className}`.trim()}
      icon={<Icon name={icon} />}
    />
  )
}
