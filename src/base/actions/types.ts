import type { ComponentPropsWithRef, ReactNode, RefObject } from 'react'
import type { IconName } from '../icons/iconNames'

/** Available visual treatments for a button. */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'

/** Explicit heights from 20 to 64 pixels. */
export type ButtonSize = '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'

/** Props for Button. */
export interface ButtonProps extends ComponentPropsWithRef<'button'> {
  /** Visual treatment. Defaults to primary. */
  variant?: ButtonVariant
  /** Control height. The current density sets the default. */
  size?: ButtonSize
  /** Icon displayed with the label. */
  icon?: ReactNode
  /** Icon placement relative to the label. Defaults to leading. */
  iconPosition?: 'leading' | 'trailing'
  /** Show a spinner and suppress activation while preserving focus. */
  loading?: boolean
}

/** One choice in a button group. */
export interface ButtonGroupOption {
  /** Unique identifier for this option. */
  value: string
  /** Label for the control. */
  label: string
  /** Disable user interaction. */
  disabled?: boolean
}

/** Props for ButtonGroup. */
export interface ButtonGroupProps {
  /** Options in display order. */
  options: readonly ButtonGroupOption[]
  /** Label for the control. */
  label: string
  /** Control height. The current density sets the default. */
  size?: ButtonSize
  /** Current controlled value. */
  value?: string
  /** Initial value for uncontrolled use. */
  defaultValue?: string
  /** Called with the new value after a user edit. */
  onChange?: (value: string) => void
}

/** Props for Chip. */
export interface ChipProps extends Omit<ButtonProps, 'variant' | 'aria-pressed'> {
  /** Controlled pressed state. */
  selected?: boolean
  /** Initial pressed state. Defaults to false. */
  defaultSelected?: boolean
  /** Called with the next pressed state. */
  onSelectedChange?: (selected: boolean) => void
}

/** Props for IconButton. */
export interface IconButtonProps
  extends Omit<ButtonProps, 'children' | 'icon' | 'iconPosition' | 'aria-label'> {
  /** Catalog icon identifier. */
  icon: IconName
  /** Accessible name for the icon button. */
  'aria-label': string
}

/** Props for Link. */
export interface LinkProps extends ComponentPropsWithRef<'a'> {
  /** Link destination. */
  href: string
  /** Icon displayed with the label. */
  icon?: ReactNode
}

/** One command in a menu. */
export interface MenuItem {
  /** Command identifier returned to the caller. */
  value: string
  /** Label for the control. */
  label: string
  /** Icon displayed with the label. */
  icon?: IconName
  /** Disable user interaction. */
  disabled?: boolean
}

/** Props for Menu. */
export interface MenuProps {
  /** Menu items in display order. */
  items: readonly MenuItem[]
  /** Called with the activated item value. */
  onSelect: (value: string) => void
  /** Overrides for the menu trigger button. */
  trigger?: Partial<IconButtonProps>
}

export interface MenuListProps extends Pick<MenuProps, 'items' | 'onSelect'> {
  id: string
  label: string
  anchor: RefObject<HTMLButtonElement | null>
  initial: MenuItem
  enabled: readonly MenuItem[]
  close: () => void
  dismiss: () => void
}

/** Props for SplitButton. */
export interface SplitButtonProps extends Omit<ButtonProps, 'onSelect'> {
  /** Menu items in display order. */
  items: MenuProps['items']
  /** Called with the activated item value. */
  onSelect: MenuProps['onSelect']
  /** Accessible name for the menu button. */
  menuLabel: string
}

/** Props for Tag. */
export interface TagProps extends Omit<ButtonProps, 'children' | 'icon' | 'variant' | 'onClick'> {
  /** Tag text. */
  children: string
  /** Called when the remove control is activated. */
  onRemove: () => void
}
