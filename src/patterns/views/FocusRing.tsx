import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Focus indicator. Override the default label through props. */
export type FocusRingProps = ControlProps & LabelProps

const definition = {
  name: 'FocusRing',
  group: 'basic',
  title: 'Focus indicator',
  preset: ['focus', 'Press Tab', []],
} as const

export function FocusRingView(props: FocusRingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
