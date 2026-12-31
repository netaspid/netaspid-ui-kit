import { useLocale } from '../../locale/useLocale'
import { Icon } from '../icons/Icon'
import { Button } from './Button'
import type { TagProps } from './types'

/** Display a removable label. */
export function Tag({ children, onRemove, className = '', ...props }: TagProps) {
  const { translate: t } = useLocale()
  return (
    <Button
      {...props}
      className={`ns-tag ${className}`.trim()}
      variant="ghost"
      aria-label={props['aria-label'] ?? t('Remove tag {label}').replace('{label}', () => children)}
      icon={<Icon name="close" />}
      iconPosition="trailing"
      onClick={onRemove}
    >
      {children}
    </Button>
  )
}
