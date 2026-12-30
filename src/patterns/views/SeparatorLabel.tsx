import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Section separator. Override the default label through props. */
export type SeparatorLabelProps = ControlProps & LabelProps

const definition = {
  name: 'SeparatorLabel',
  group: 'basic',
  title: 'Section separator',
  preset: ['divider', 'This week', []],
} as const

export function SeparatorLabelView(props: SeparatorLabelProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
