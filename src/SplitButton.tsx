import { Button, type ButtonProps } from './Button'
import { Menu, type MenuProps } from './Menu'

/** Props for SplitButton. */
export interface SplitButtonProps extends Omit<ButtonProps, 'onSelect'> {
  /** Menu items in display order. */
  items: MenuProps['items']
  /** Called with the activated item value. */
  onSelect: MenuProps['onSelect']
  /** Accessible name for the menu button. */
  menuLabel: string
}

/** Pair a primary action with a command menu. */
export function SplitButton({
  items, onSelect, menuLabel, variant = 'primary', size, disabled, loading, ...props
}: SplitButtonProps) {
  return (
    <div className="ns-split-button">
      <Button {...props} variant={variant} size={size} disabled={disabled} loading={loading} />
      <Menu items={items} onSelect={onSelect} trigger={{
        icon: 'chevron-down', 'aria-label': menuLabel, variant, size, disabled: disabled || loading,
      }} />
    </div>
  )
}
