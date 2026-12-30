import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Links / Air quality. Supply a profile with three objects and three stages. */
export type AirTopologyProps = CompositionProps & NavigationProps

const definition = {
  name: 'AirTopology',
  group: 'app-air',
  title: 'Links | Air quality',
  preset: ['special5'],
} as const

export function AirTopologyView(props: AirTopologyProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
