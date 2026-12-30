import { Button, type ButtonProps } from './Button'
import { Menu, type MenuProps } from './Menu'

export interface SplitButtonProps extends Omit<ButtonProps, 'onSelect'> {
  items: MenuProps['items']
  onSelect: MenuProps['onSelect']
  menuLabel: string
}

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
