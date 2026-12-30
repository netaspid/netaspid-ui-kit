import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Telecom. Supply a profile with three objects and three stages. */
export type TowerPairProps = CompositionProps

const definition = {
  name: 'TowerPair',
  group: 'app-tower',
  title: 'Record comparison | Telecom',
  preset: ['compare'],
} as const

export function TowerPairView(props: TowerPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
