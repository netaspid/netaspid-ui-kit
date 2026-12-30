import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Pathway / Transportation. Supply a profile with three objects and three stages. */
export type CargoRouteStopsProps = CompositionProps & NavigationProps

const definition = {
  name: 'CargoRouteStops',
  group: 'app-cargo',
  title: 'Pathway | Transportation',
  preset: ['special1'],
} as const

export function CargoRouteStopsView(props: CargoRouteStopsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
