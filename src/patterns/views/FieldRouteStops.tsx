import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Pathway / On-site service. Supply a profile with three objects and three stages. */
export type FieldRouteStopsProps = CompositionProps & NavigationProps

const definition = {
  name: 'FieldRouteStops',
  group: 'app-field',
  title: 'Pathway | On-site service',
  preset: ['special1'],
} as const

export function FieldRouteStopsView(props: FieldRouteStopsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
