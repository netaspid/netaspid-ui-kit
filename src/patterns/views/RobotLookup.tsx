import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Robotics. Supply a profile with three objects and three stages. */
export type RobotLookupProps = CompositionProps

const definition = {
  name: 'RobotLookup',
  group: 'app-robot',
  title: 'Item lookup | Robotics',
  preset: ['finder'],
} as const

export function RobotLookupView(props: RobotLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
