import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Parking. Supply a profile with three objects and three stages. */
export type ParkingChecklistProps = CompositionProps

const definition = {
  name: 'ParkingChecklist',
  group: 'app-parking',
  title: 'Completeness check | Parking',
  preset: ['quality'],
} as const

export function ParkingChecklistView(props: ParkingChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
