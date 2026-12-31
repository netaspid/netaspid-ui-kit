import { useLocale } from '../../locale/useLocale'
import { OptionButton } from './SelectOption'
import type { ListboxProps, OptionListProps } from './types'
import { useListbox, useOptionList } from './useListbox'

export function Listbox(props: ListboxProps) {
  const { options, label, selected = [], multiple, onSelect, id, active, virtual } = props
  const { translate: t } = useLocale()
  const { bind, onMouseDown } = useListbox(props)
  return (
    <>
      <div
        id={id}
        role="listbox"
        aria-label={label}
        aria-multiselectable={multiple}
        className="ns-option-list"
        onMouseDown={onMouseDown}
      >
        {options.map((option, i) => (
          <OptionButton
            {...option}
            {...bind(option)}
            key={option.value}
            id={id + '-' + i}
            active={active === option}
            tabIndex={virtual ? -1 : undefined}
            selected={selected.includes(option.value)}
            onSelect={onSelect}
          />
        ))}
      </div>
      {!options.length && <span role="status">{t('No matches')}</span>}
    </>
  )
}

export function OptionList(props: OptionListProps) {
  const list = useOptionList(props)
  return <Listbox {...props} {...list} />
}
