import { Button } from './Button'
import { Menu } from './Menu'
import type { SplitButtonProps } from './types'

/** Pair a primary action with a command menu. */
export function SplitButton({
  items,
  onSelect,
  menuLabel,
  variant = 'primary',
  size,
  disabled,
  loading,
  ...props
}: SplitButtonProps) {
  return (
    <div className="ns-split-button">
      <Button {...props} variant={variant} size={size} disabled={disabled} loading={loading} />
      <Menu
        items={items}
        onSelect={onSelect}
        trigger={{
          icon: 'chevron-down',
          'aria-label': menuLabel,
          variant,
          size,
          disabled: disabled || loading,
        }}
      />
    </div>
  )
}
