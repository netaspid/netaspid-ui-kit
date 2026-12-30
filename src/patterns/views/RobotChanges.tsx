import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Robotics. Supply a profile with three objects and three stages. */
export type RobotChangesProps = CompositionProps

const definition = {
  name: 'RobotChanges',
  group: 'app-robot',
  title: 'Change preview | Robotics',
  preset: ['audit'],
} as const

export function RobotChangesView(props: RobotChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
