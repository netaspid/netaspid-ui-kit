import { Icon, type IconName } from './Icon'
/** Data for an option in a selection list. */
export interface SelectOptionData {
  /** Unique value returned on selection. */
  value: string
  /** Label for the control. */
  label: string
  /** Supporting text below the option label. */
  description?: string
  /** Icon displayed with the label. */
  icon?: IconName
  /** Disable user interaction. */
  disabled?: boolean
}
/** Props for SelectOption. */
export interface SelectOptionProps extends SelectOptionData {
  /** Mark this option as selected. */
  selected?: boolean
  /** Highlight the option during keyboard navigation. */
  active?: boolean
  /** DOM identifier for the active descendant. */
  id?: string
  /** Called with the activated item value. */
  onSelect?: (value: string) => void
}

/** Display a selectable list item. */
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
