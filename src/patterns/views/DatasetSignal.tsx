import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Data markup. Supply a profile with three objects and three stages. */
export type DatasetSignalProps = CompositionProps

const definition = {
  name: 'DatasetSignal',
  group: 'app-dataset',
  title: 'Analytics dashboard | Data markup',
  preset: ['trend'],
} as const

export function DatasetSignalView(props: DatasetSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
