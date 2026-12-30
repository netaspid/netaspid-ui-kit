import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Robotics. Supply a profile with three objects and three stages. */
export type RobotRuleProps = CompositionProps

const definition = {
  name: 'RobotRule',
  group: 'app-robot',
  title: 'Selection rule | Robotics',
  preset: ['filter'],
} as const

export function RobotRuleView(props: RobotRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
