import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Links / Water supply. Supply a profile with three objects and three stages. */
export type WaterTopologyProps = CompositionProps & NavigationProps

const definition = {
  name: 'WaterTopology',
  group: 'app-water',
  title: 'Links | Water supply',
  preset: ['special5'],
} as const

export function WaterTopologyView(props: WaterTopologyProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
