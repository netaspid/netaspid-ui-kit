import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Fleet management. Supply a profile with three objects and three stages. */
export type FleetChangesProps = CompositionProps

const definition = {
  name: 'FleetChanges',
  group: 'app-fleet',
  title: 'Change preview | Fleet management',
  preset: ['audit'],
} as const

export function FleetChangesView(props: FleetChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
