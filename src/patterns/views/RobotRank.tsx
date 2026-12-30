import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Ranking / Robotics. Supply a profile with three objects and three stages. */
export type RobotRankProps = CompositionProps

const definition = {
  name: 'RobotRank',
  group: 'app-robot',
  title: 'Ranking | Robotics',
  preset: ['rank'],
} as const

export function RobotRankView(props: RobotRankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
