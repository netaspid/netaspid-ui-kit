import { useLocale } from './LocaleProvider'
import { Button, type ButtonProps } from './Button'
import { Icon } from './Icon'

/** Props for Tag. */
export interface TagProps extends Omit<ButtonProps, 'children' | 'icon' | 'variant' | 'onClick'> {
  /** Tag text. */
  children: string
  /** Called when the remove control is activated. */
  onRemove: () => void
}

/** Display a removable label. */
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
