import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Signal threshold / Robotics. Supply a profile with three objects and three stages. */
export type RobotThresholdsProps = CompositionProps & NavigationProps

const definition = {
  name: 'RobotThresholds',
  group: 'app-robot',
  title: 'Signal threshold | Robotics',
  preset: ['special1'],
} as const

export function RobotThresholdsView(props: RobotThresholdsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
