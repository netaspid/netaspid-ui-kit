import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Robotics. Supply a profile with three objects and three stages. */
export type RobotBatchProps = CompositionProps

const definition = {
  name: 'RobotBatch',
  group: 'app-robot',
  title: 'Batch operation | Robotics',
  preset: ['bulk'],
} as const

export function RobotBatchView(props: RobotBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
