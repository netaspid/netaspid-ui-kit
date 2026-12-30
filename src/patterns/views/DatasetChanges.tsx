import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Data markup. Supply a profile with three objects and three stages. */
export type DatasetChangesProps = CompositionProps

const definition = {
  name: 'DatasetChanges',
  group: 'app-dataset',
  title: 'Change preview | Data markup',
  preset: ['audit'],
} as const

export function DatasetChangesView(props: DatasetChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
