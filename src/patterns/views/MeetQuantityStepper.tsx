import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Places / Negotiating. Supply a profile with three objects and three stages. */
export type MeetQuantityStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'MeetQuantityStepper',
  group: 'app-meet',
  title: 'Places | Negotiating',
  preset: ['special5'],
} as const

export function MeetQuantityStepperView(props: MeetQuantityStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
