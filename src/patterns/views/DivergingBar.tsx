import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Deviations from zero. Override the default label through props. */
export type DivergingBarProps = ControlProps & LabelProps

const definition = {
  name: 'DivergingBar',
  group: 'charts',
  title: 'Deviations from zero',
  preset: ['diverge', 'Balance', []],
} as const

export function DivergingBarView(props: DivergingBarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
