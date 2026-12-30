import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / The power grid. Supply a profile with three objects and three stages. */
export type GridThresholdProps = CompositionProps

const definition = {
  name: 'GridThreshold',
  group: 'app-grid',
  title: 'Threshold check | The power grid',
  preset: ['limit'],
} as const

export function GridThresholdView(props: GridThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
