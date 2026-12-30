import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Robotics. Supply a profile with three objects and three stages. */
export type RobotSelectionTotalProps = CompositionProps

const definition = {
  name: 'RobotSelectionTotal',
  group: 'app-robot',
  title: 'Selection total | Robotics',
  preset: ['sum'],
} as const

export function RobotSelectionTotalView(props: RobotSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
