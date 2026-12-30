import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Places / Hotels. Supply a profile with three objects and three stages. */
export type HotelQuantityStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'HotelQuantityStepper',
  group: 'app-hotel',
  title: 'Places | Hotels',
  preset: ['special5'],
} as const

export function HotelQuantityStepperView(props: HotelQuantityStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
