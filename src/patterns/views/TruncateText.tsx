import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Consolidated text. Override the default label through props. */
export type TruncateTextProps = ControlProps & LabelProps

const definition = {
  name: 'TruncateText',
  group: 'basic',
  title: 'Consolidated text',
  preset: ['quote', 'Project of urban navigation and renewal of transport scheme', []],
} as const

export function TruncateTextView(props: TruncateTextProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
