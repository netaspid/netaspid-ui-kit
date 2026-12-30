import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Robotics. Supply a profile with three objects and three stages. */
export type RobotRelationProps = CompositionProps

const definition = {
  name: 'RobotRelation',
  group: 'app-robot',
  title: 'Related item | Robotics',
  preset: ['relation'],
} as const

export function RobotRelationView(props: RobotRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
