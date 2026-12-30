import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Pathway / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillRouteStopsProps = CompositionProps & NavigationProps

const definition = {
  name: 'FulfillRouteStops',
  group: 'app-fulfill',
  title: 'Pathway | Warehouse and equipment',
  preset: ['special1'],
} as const

export function FulfillRouteStopsView(props: FulfillRouteStopsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
