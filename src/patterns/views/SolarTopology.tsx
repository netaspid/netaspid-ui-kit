import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Links / Solar power. Supply a profile with three objects and three stages. */
export type SolarTopologyProps = CompositionProps & NavigationProps

const definition = {
  name: 'SolarTopology',
  group: 'app-solar',
  title: 'Links | Solar power',
  preset: ['special5'],
} as const

export function SolarTopologyView(props: SolarTopologyProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
