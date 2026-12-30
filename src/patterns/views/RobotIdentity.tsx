import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Robotics. Supply a profile with three objects and three stages. */
export type RobotIdentityProps = CompositionProps

const definition = {
  name: 'RobotIdentity',
  group: 'app-robot',
  title: 'Item details | Robotics',
  preset: ['identity'],
} as const

export function RobotIdentityView(props: RobotIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
