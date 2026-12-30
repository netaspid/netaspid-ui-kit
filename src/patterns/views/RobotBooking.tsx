import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Scheduled action / Robotics. Supply a profile with three objects and three stages. */
export type RobotBookingProps = CompositionProps

const definition = {
  name: 'RobotBooking',
  group: 'app-robot',
  title: 'Scheduled action | Robotics',
  preset: ['plan'],
} as const

export function RobotBookingView(props: RobotBookingProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
