import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Data markup. Supply a profile with three objects and three stages. */
export type DatasetThresholdProps = CompositionProps

const definition = {
  name: 'DatasetThreshold',
  group: 'app-dataset',
  title: 'Threshold check | Data markup',
  preset: ['limit'],
} as const

export function DatasetThresholdView(props: DatasetThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
