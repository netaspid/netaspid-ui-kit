import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Robotics. Supply a profile with three objects and three stages. */
export type RobotOwnerProps = CompositionProps

const definition = {
  name: 'RobotOwner',
  group: 'app-robot',
  title: 'Assignee selection | Robotics',
  preset: ['assign'],
} as const

export function RobotOwnerView(props: RobotOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
