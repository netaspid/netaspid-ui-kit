import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Telecom. Supply a profile with three objects and three stages. */
export type TowerSignalProps = CompositionProps

const definition = {
  name: 'TowerSignal',
  group: 'app-tower',
  title: 'Analytics dashboard | Telecom',
  preset: ['trend'],
} as const

export function TowerSignalView(props: TowerSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
