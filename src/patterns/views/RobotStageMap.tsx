import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Robotics. Supply a profile with three objects and three stages. */
export type RobotStageMapProps = CompositionProps

const definition = {
  name: 'RobotStageMap',
  group: 'app-robot',
  title: 'Transition matrix | Robotics',
  preset: ['matrix'],
} as const

export function RobotStageMapView(props: RobotStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
