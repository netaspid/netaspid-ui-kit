import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Robotics. Supply a profile with three objects and three stages. */
export type RobotChecklistProps = CompositionProps

const definition = {
  name: 'RobotChecklist',
  group: 'app-robot',
  title: 'Completeness check | Robotics',
  preset: ['quality'],
} as const

export function RobotChecklistView(props: RobotChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
