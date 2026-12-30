import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Fragment of the team. Override the default label through props. */
export type InlineCodeProps = ControlProps & LabelProps

const definition = {
  name: 'InlineCode',
  group: 'basic',
  title: 'Fragment of the team',
  preset: ['copy', 'ui.toggle()', []],
} as const

export function InlineCodeView(props: InlineCodeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
