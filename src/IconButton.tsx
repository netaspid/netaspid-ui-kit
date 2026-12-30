import { Button, type ButtonProps } from './Button'
import { Icon, type IconName } from './Icon'

export interface IconButtonProps extends Omit<ButtonProps, 'children' | 'icon' | 'iconPosition' | 'aria-label'> {
  icon: IconName
  'aria-label': string
}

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
