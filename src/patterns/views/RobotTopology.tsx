import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Links / Robotics. Supply a profile with three objects and three stages. */
export type RobotTopologyProps = CompositionProps & NavigationProps

const definition = {
  name: 'RobotTopology',
  group: 'app-robot',
  title: 'Links | Robotics',
  preset: ['special5'],
} as const

export function RobotTopologyView(props: RobotTopologyProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
