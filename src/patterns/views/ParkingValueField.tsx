import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Parking. Supply a profile with three objects and three stages. */
export type ParkingValueFieldProps = CompositionProps

const definition = {
  name: 'ParkingValueField',
  group: 'app-parking',
  title: 'Baseline deviation | Parking',
  preset: ['unit'],
} as const

export function ParkingValueFieldView(props: ParkingValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
