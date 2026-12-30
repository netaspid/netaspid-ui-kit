import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Regulator / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalFanSpeedProps = CompositionProps & NavigationProps

const definition = {
  name: 'RentalFanSpeed',
  group: 'app-rental',
  title: 'Regulator | Rental of equipment',
  preset: ['special4'],
} as const

export function RentalFanSpeedView(props: RentalFanSpeedProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
