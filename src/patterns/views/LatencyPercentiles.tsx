import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Percentyls of delay. Override the default label and options through props. */
export type LatencyPercentilesProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'LatencyPercentiles',
  group: 'monitoring',
  title: 'Percentyls of delay',
  preset: ['compare', 'API', ['p95', 'p99']],
} as const

export function LatencyPercentilesView(props: LatencyPercentilesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
