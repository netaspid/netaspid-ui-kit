import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Robotics. Supply a profile with three objects and three stages. */
export type RobotProjectionProps = CompositionProps

const definition = {
  name: 'RobotProjection',
  group: 'app-robot',
  title: 'Period forecast | Robotics',
  preset: ['forecast'],
} as const

export function RobotProjectionView(props: RobotProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
