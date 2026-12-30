import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Data markup. Supply a profile with three objects and three stages. */
export type DatasetShareProps = CompositionProps

const definition = {
  name: 'DatasetShare',
  group: 'app-dataset',
  title: 'Metric breakdown | Data markup',
  preset: ['split'],
} as const

export function DatasetShareView(props: DatasetShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
