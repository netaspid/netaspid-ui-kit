import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Pathway / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierRouteStopsProps = CompositionProps & NavigationProps

const definition = {
  name: 'CourierRouteStops',
  group: 'app-courier',
  title: 'Pathway | Courier delivery',
  preset: ['special1'],
} as const

export function CourierRouteStopsView(props: CourierRouteStopsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
