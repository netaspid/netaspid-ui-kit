import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Robotics. Supply a profile with three objects and three stages. */
export type RobotStatusActionProps = CompositionProps

const definition = {
  name: 'RobotStatusAction',
  group: 'app-robot',
  title: 'Status action | Robotics',
  preset: ['action'],
} as const

export function RobotStatusActionView(props: RobotStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
