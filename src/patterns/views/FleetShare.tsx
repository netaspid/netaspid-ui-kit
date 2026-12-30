import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Fleet management. Supply a profile with three objects and three stages. */
export type FleetShareProps = CompositionProps

const definition = {
  name: 'FleetShare',
  group: 'app-fleet',
  title: 'Metric breakdown | Fleet management',
  preset: ['split'],
} as const

export function FleetShareView(props: FleetShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
