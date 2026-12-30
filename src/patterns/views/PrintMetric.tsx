import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Printing. Supply a profile with three objects and three stages. */
export type PrintMetricProps = CompositionProps

const definition = {
  name: 'PrintMetric',
  group: 'app-print',
  title: 'Period indicator | Printing',
  preset: ['metric'],
} as const

export function PrintMetricView(props: PrintMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
