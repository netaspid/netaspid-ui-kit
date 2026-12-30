import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Participants in the session. Override the default label and options through props. */
export type MultiCursorProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'MultiCursor',
  group: 'advanced',
  title: 'Participants in the session',
  preset: ['team', 'Editing', ['Mira Lee', 'Jan Serov', 'Anna Belova']],
} as const

export function MultiCursorView(props: MultiCursorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
