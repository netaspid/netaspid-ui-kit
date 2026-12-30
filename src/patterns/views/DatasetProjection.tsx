import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Data markup. Supply a profile with three objects and three stages. */
export type DatasetProjectionProps = CompositionProps

const definition = {
  name: 'DatasetProjection',
  group: 'app-dataset',
  title: 'Period forecast | Data markup',
  preset: ['forecast'],
} as const

export function DatasetProjectionView(props: DatasetProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
