import { useLocale } from '../../locale/useLocale'
import { Icon } from '../icons/Icon'
import { SelectionInputs, SuggestionPanel } from './SuggestionPanel'
import type { ChoiceFieldProps } from './types'
import { useChoiceField } from './useChoice'

/** Button trigger and searchable popup shared by single and multiple selection. */
export function ChoiceField(props: ChoiceFieldProps) {
  const { options, label, name, disabled, multiple, error, selected } = props
  const { translate: t } = useLocale()
  const { trigger, root, onBlur, title, position, first, open, input, list } = useChoiceField(props)
  const errorId = list.id + '-error'
  return (
    <div className="ns-choice" ref={root} onBlur={onBlur}>
      <SelectionInputs name={name} disabled={disabled} selected={selected} options={options} />
      {error && (
        <span id={errorId} role="alert">
          {error}
        </span>
      )}
      <div className="ns-choice-header">
        <span>{label}</span>
        <span>
          {position} / {options.length}
        </span>
      </div>
      <button
        type="button"
        className="ns-choice-trigger"
        disabled={disabled}
        aria-label={label + ' | ' + title}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? list.id : undefined}
        {...trigger}
      >
        <Icon name={first?.icon ?? 'layers'} size={18} />
        <span>
          {title}
          {first?.description && <small>{first.description}</small>}
        </span>
        <Icon name="chevron-down" size={14} />
      </button>
      {open && (
        <SuggestionPanel {...list} anchor={root} label={label} multiple={multiple}>
          <input
            {...input}
            className="ns-input"
            role="combobox"
            aria-autocomplete="list"
            type="search"
            aria-label={t('Filter options')}
            placeholder={t('Find an option')}
          />
        </SuggestionPanel>
      )}
    </div>
  )
}
