import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Conclusion of session. Override the default label and options through props. */
export type PowerMenuProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'PowerMenu',
  group: 'os',
  title: 'Conclusion of session',
  preset: ['menu', 'Storage system', ['Sleep', 'Restarting', 'Complete']],
} as const

export function PowerMenuView(props: PowerMenuProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
