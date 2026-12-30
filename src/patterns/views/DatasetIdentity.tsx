import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Data markup. Supply a profile with three objects and three stages. */
export type DatasetIdentityProps = CompositionProps

const definition = {
  name: 'DatasetIdentity',
  group: 'app-dataset',
  title: 'Item details | Data markup',
  preset: ['identity'],
} as const

export function DatasetIdentityView(props: DatasetIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
