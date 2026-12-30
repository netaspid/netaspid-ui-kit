import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Data markup. Supply a profile with three objects and three stages. */
export type DatasetSelectionTotalProps = CompositionProps

const definition = {
  name: 'DatasetSelectionTotal',
  group: 'app-dataset',
  title: 'Selection total | Data markup',
  preset: ['sum'],
} as const

export function DatasetSelectionTotalView(props: DatasetSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
