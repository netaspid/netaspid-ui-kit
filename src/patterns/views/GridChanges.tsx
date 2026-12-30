import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / The power grid. Supply a profile with three objects and three stages. */
export type GridChangesProps = CompositionProps

const definition = {
  name: 'GridChanges',
  group: 'app-grid',
  title: 'Change preview | The power grid',
  preset: ['audit'],
} as const

export function GridChangesView(props: GridChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
