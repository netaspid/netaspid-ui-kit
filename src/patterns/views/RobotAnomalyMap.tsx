import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Map of events / Robotics. Supply a profile with three objects and three stages. */
export type RobotAnomalyMapProps = CompositionProps & NavigationProps

const definition = {
  name: 'RobotAnomalyMap',
  group: 'app-robot',
  title: 'Map of events | Robotics',
  preset: ['special0'],
} as const

export function RobotAnomalyMapView(props: RobotAnomalyMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
