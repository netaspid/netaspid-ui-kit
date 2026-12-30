import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Fleet management. Supply a profile with three objects and three stages. */
export type FleetChecklistProps = CompositionProps

const definition = {
  name: 'FleetChecklist',
  group: 'app-fleet',
  title: 'Completeness check | Fleet management',
  preset: ['quality'],
} as const

export function FleetChecklistView(props: FleetChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
