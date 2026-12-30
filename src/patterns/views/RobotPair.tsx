import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Robotics. Supply a profile with three objects and three stages. */
export type RobotPairProps = CompositionProps

const definition = {
  name: 'RobotPair',
  group: 'app-robot',
  title: 'Record comparison | Robotics',
  preset: ['compare'],
} as const

export function RobotPairView(props: RobotPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
