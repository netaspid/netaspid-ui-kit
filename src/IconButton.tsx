import { Button, type ButtonProps } from './Button'
import { Icon, type IconName } from './Icon'

/** Props for IconButton. */
export interface IconButtonProps extends Omit<ButtonProps, 'children' | 'icon' | 'iconPosition' | 'aria-label'> {
  /** Catalog icon identifier. */
  icon: IconName
  /** Accessible name for the icon button. */
  'aria-label': string
}

/** Trigger an action with an accessible icon label. */
export function IconButton({
  icon, variant = 'ghost', className = '', title, ...props
}: IconButtonProps) {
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
