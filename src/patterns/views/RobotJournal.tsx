import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Route history / Robotics. Supply a profile with three objects and three stages. */
export type RobotJournalProps = CompositionProps

const definition = {
  name: 'RobotJournal',
  group: 'app-robot',
  title: 'Route history | Robotics',
  preset: ['log'],
} as const

export function RobotJournalView(props: RobotJournalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
