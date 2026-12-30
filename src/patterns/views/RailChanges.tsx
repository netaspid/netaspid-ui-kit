import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / The railway. Supply a profile with three objects and three stages. */
export type RailChangesProps = CompositionProps

const definition = {
  name: 'RailChanges',
  group: 'app-rail',
  title: 'Change preview | The railway',
  preset: ['audit'],
} as const

export function RailChangesView(props: RailChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
