import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Restaurant. Supply a profile with three objects and three stages. */
export type TableThresholdProps = CompositionProps

const definition = {
  name: 'TableThreshold',
  group: 'app-table',
  title: 'Threshold check | Restaurant',
  preset: ['limit'],
} as const

export function TableThresholdView(props: TableThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
