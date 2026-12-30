import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Fleet management. Supply a profile with three objects and three stages. */
export type FleetProjectionProps = CompositionProps

const definition = {
  name: 'FleetProjection',
  group: 'app-fleet',
  title: 'Period forecast | Fleet management',
  preset: ['forecast'],
} as const

export function FleetProjectionView(props: FleetProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
