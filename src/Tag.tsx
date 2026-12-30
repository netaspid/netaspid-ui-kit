import { useLocale } from './LocaleProvider'
import { Button, type ButtonProps } from './Button'
import { Icon } from './Icon'

export interface TagProps extends Omit<ButtonProps, 'children' | 'icon' | 'variant' | 'onClick'> {
  children: string
  onRemove: () => void
}

export function Tag({ children, onRemove, className = '', ...props }: TagProps) {
  const { translate: t } = useLocale()
  return (
    <Button {...props} className={`ns-tag ${className}`.trim()} variant="ghost"
      aria-label={props['aria-label'] ?? t('Remove tag {label}').replace('{label}', () => children)}
      icon={<Icon name="close" />} iconPosition="trailing" onClick={onRemove}>
      {children}
    </Button>
  )
}
