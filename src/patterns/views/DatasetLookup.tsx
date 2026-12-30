import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Data markup. Supply a profile with three objects and three stages. */
export type DatasetLookupProps = CompositionProps

const definition = {
  name: 'DatasetLookup',
  group: 'app-dataset',
  title: 'Item lookup | Data markup',
  preset: ['finder'],
} as const

export function DatasetLookupView(props: DatasetLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
