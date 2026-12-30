import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Links / Telecom. Supply a profile with three objects and three stages. */
export type TowerTopologyProps = CompositionProps & NavigationProps

const definition = {
  name: 'TowerTopology',
  group: 'app-tower',
  title: 'Links | Telecom',
  preset: ['special5'],
} as const

export function TowerTopologyView(props: TowerTopologyProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
