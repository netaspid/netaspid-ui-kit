import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Parking. Supply a profile with three objects and three stages. */
export type ParkingChangesProps = CompositionProps

const definition = {
  name: 'ParkingChanges',
  group: 'app-parking',
  title: 'Change preview | Parking',
  preset: ['audit'],
} as const

export function ParkingChangesView(props: ParkingChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
