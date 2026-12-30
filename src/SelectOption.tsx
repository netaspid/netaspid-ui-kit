import { Icon, type IconName } from './Icon'
export interface SelectOptionData {
  value: string
  label: string
  description?: string
  icon?: IconName
  disabled?: boolean
}
export interface SelectOptionProps extends SelectOptionData {
  selected?: boolean
  active?: boolean
  id?: string
  onSelect?: (value: string) => void
}

export function SelectOption({ value, label, description, icon, disabled, selected, active, id, onSelect }: SelectOptionProps) {
  return (
    <button className="ns-option" id={id} type="button" role="option"
      aria-selected={selected ?? false} data-active={active} disabled={disabled}
      tabIndex={active === false ? -1 : 0} onClick={() => onSelect?.(value)}>
      <span className="ns-option-mark" aria-hidden="true">
        {icon ? <Icon name={icon} size={16} /> : label.slice(0, 1)}
      </span>
      <span>{label}{description && <small>{description}</small>}</span>
      {selected && <Icon name="check" size={16} />}
    </button>
  )
}
