import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Telecom. Supply a profile with three objects and three stages. */
export type TowerSelectionTotalProps = CompositionProps

const definition = {
  name: 'TowerSelectionTotal',
  group: 'app-tower',
  title: 'Selection total | Telecom',
  preset: ['sum'],
} as const

export function TowerSelectionTotalView(props: TowerSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
