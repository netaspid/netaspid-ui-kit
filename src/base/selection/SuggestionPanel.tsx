import { Listbox } from './OptionList'
import type { SelectionInputsProps, SuggestionPanelProps } from './types'
import { submittedKeys, useSuggestionPanel } from './useListbox'

export function SelectionInputs(props: SelectionInputsProps) {
  return submittedKeys(props).map((value) => (
    <input type="hidden" name={props.name} value={value} key={value} />
  ))
}

export function SuggestionPanel(props: SuggestionPanelProps) {
  const panel = useSuggestionPanel(props)
  return (
    <div {...panel} className="ns-choice-panel">
      {props.children}
      <Listbox {...props} virtual />
    </div>
  )
}
