import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period indicator / Robotics. Supply a profile with three objects and three stages. */
export type RobotMetricProps = CompositionProps

const definition = {
  name: 'RobotMetric',
  group: 'app-robot',
  title: 'Period indicator | Robotics',
  preset: ['metric'],
} as const

export function RobotMetricView(props: RobotMetricProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
