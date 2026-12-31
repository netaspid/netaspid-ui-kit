import { Icon } from '../icons/Icon'
import type { OptionButtonProps, SelectOptionProps } from './types'

/** Display a selectable list item. */
export function SelectOption(props: SelectOptionProps) {
  return <OptionButton {...props} />
}
export function OptionButton({
  ref,
  onKeyDown,
  value,
  label,
  description,
  icon,
  disabled,
  selected,
  active,
  tabIndex,
  id,
  onSelect,
}: OptionButtonProps) {
  return (
    <button
      ref={ref}
      onKeyDown={onKeyDown}
      className="ns-option"
      id={id}
      type="button"
      role="option"
      aria-selected={selected ?? false}
      data-active={active}
      disabled={disabled}
      tabIndex={tabIndex ?? (active === false ? -1 : 0)}
      onClick={() => onSelect?.(value)}
    >
      <span className="ns-option-mark" aria-hidden="true">
        {icon ? <Icon name={icon} size={16} /> : label.slice(0, 1)}
      </span>
      <span>
        {label}
        {description && <small>{description}</small>}
      </span>
      {selected && <Icon name="check" size={16} />}
    </button>
  )
}
