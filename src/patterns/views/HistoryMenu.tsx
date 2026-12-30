import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** History of transitions. Override the default label and options through props. */
export type HistoryMenuProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'HistoryMenu',
  group: 'navigation',
  title: 'History of transitions',
  preset: ['menu', 'Recently', ['Summary', 'Contacts', 'Handbook']],
} as const

export function HistoryMenuView(props: HistoryMenuProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
