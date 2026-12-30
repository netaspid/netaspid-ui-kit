import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Robotics. Supply a profile with three objects and three stages. */
export type RobotStageFacetProps = CompositionProps

const definition = {
  name: 'RobotStageFacet',
  group: 'app-robot',
  title: 'Stage filter | Robotics',
  preset: ['facet'],
} as const

export function RobotStageFacetView(props: RobotStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
