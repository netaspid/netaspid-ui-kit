import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Relocations. Supply a profile with three objects and three stages. */
export type MoveMetricProps = CompositionProps

const definition = {
  name: 'MoveMetric',
  group: 'app-move',
  title: 'Period indicator | Relocations',
  preset: ['metric'],
} as const

export function MoveMetricView(props: MoveMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
