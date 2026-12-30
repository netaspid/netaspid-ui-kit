import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Pathway / Maritime logistics. Supply a profile with three objects and three stages. */
export type PortRouteStopsProps = CompositionProps & NavigationProps

const definition = {
  name: 'PortRouteStops',
  group: 'app-port',
  title: 'Pathway | Maritime logistics',
  preset: ['special1'],
} as const

export function PortRouteStopsView(props: PortRouteStopsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
