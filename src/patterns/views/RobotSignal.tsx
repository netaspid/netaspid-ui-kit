import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Robotics. Supply a profile with three objects and three stages. */
export type RobotSignalProps = CompositionProps

const definition = {
  name: 'RobotSignal',
  group: 'app-robot',
  title: 'Analytics dashboard | Robotics',
  preset: ['trend'],
} as const

export function RobotSignalView(props: RobotSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
