import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Robotics. Supply a profile with three objects and three stages. */
export type RobotThresholdProps = CompositionProps

const definition = {
  name: 'RobotThreshold',
  group: 'app-robot',
  title: 'Threshold check | Robotics',
  preset: ['limit'],
} as const

export function RobotThresholdView(props: RobotThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
