import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Channels / Robotics. Supply a profile with three objects and three stages. */
export type RobotToggleGroupProps = CompositionProps & NavigationProps

const definition = {
  name: 'RobotToggleGroup',
  group: 'app-robot',
  title: 'Channels | Robotics',
  preset: ['special4'],
} as const

export function RobotToggleGroupView(props: RobotToggleGroupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
