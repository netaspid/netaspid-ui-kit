import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Museum funds. Supply a profile with three objects and three stages. */
export type MuseumBatchProps = CompositionProps

const definition = {
  name: 'MuseumBatch',
  group: 'app-museum',
  title: 'Batch operation | Museum funds',
  preset: ['bulk'],
} as const

export function MuseumBatchView(props: MuseumBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
