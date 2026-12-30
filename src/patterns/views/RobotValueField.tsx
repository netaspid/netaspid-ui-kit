import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Robotics. Supply a profile with three objects and three stages. */
export type RobotValueFieldProps = CompositionProps

const definition = {
  name: 'RobotValueField',
  group: 'app-robot',
  title: 'Baseline deviation | Robotics',
  preset: ['unit'],
} as const

export function RobotValueFieldView(props: RobotValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
