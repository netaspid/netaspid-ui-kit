import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Robotics. Supply a profile with three objects and three stages. */
export type RobotShareProps = CompositionProps

const definition = {
  name: 'RobotShare',
  group: 'app-robot',
  title: 'Metric breakdown | Robotics',
  preset: ['split'],
} as const

export function RobotShareView(props: RobotShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
