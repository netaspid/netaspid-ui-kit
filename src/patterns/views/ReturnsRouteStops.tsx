import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Pathway / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsRouteStopsProps = CompositionProps & NavigationProps

const definition = {
  name: 'ReturnsRouteStops',
  group: 'app-returns',
  title: 'Pathway | Reverse logistics',
  preset: ['special1'],
} as const

export function ReturnsRouteStopsView(props: ReturnsRouteStopsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
