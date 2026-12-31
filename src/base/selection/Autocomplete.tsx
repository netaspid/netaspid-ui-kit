import { useLocale } from '../../locale/useLocale'
import { Input } from '../fields/Input'
import { SelectionInputs, SuggestionPanel } from './SuggestionPanel'
import type { AutocompleteProps } from './types'
import { useAutocomplete } from './useChoice'

/** Text edits filter suggestions. Only choosing an option commits its key. */
export function Autocomplete(props: AutocompleteProps) {
  const { translate: t } = useLocale()
  const { root, selected, input, open, list } = useAutocomplete(props)
  return (
    <div className="ns-choice" ref={root}>
      <SelectionInputs {...props} selected={selected} />
      <Input
        {...input}
        id={props.id}
        ref={props.ref}
        label={props.label}
        role="combobox"
        aria-autocomplete="list"
        autoComplete="off"
        placeholder={props.placeholder ?? t('Type part of a name')}
        disabled={props.disabled}
        error={props.error}
      />
      {open && <SuggestionPanel {...list} anchor={root} label={props.label} />}
    </div>
  )
}
