import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Data markup. Supply a profile with three objects and three stages. */
export type DatasetPairProps = CompositionProps

const definition = {
  name: 'DatasetPair',
  group: 'app-dataset',
  title: 'Record comparison | Data markup',
  preset: ['compare'],
} as const

export function DatasetPairView(props: DatasetPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
