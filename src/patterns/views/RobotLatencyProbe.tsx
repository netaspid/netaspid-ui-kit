import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Measurement / Robotics. Supply a profile with three objects and three stages. */
export type RobotLatencyProbeProps = CompositionProps & NavigationProps

const definition = {
  name: 'RobotLatencyProbe',
  group: 'app-robot',
  title: 'Measurement | Robotics',
  preset: ['special2'],
} as const

export function RobotLatencyProbeView(props: RobotLatencyProbeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
