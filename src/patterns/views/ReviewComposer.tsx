import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Order evaluation. Override the default label through props. */
export type ReviewComposerProps = ControlProps & LabelProps

const definition = {
  name: 'ReviewComposer',
  group: 'shop',
  title: 'Order evaluation',
  preset: ['rate', 'Your grade', []],
} as const

export function ReviewComposerView(props: ReviewComposerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
