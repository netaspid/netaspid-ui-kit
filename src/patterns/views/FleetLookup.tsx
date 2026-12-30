import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Fleet management. Supply a profile with three objects and three stages. */
export type FleetLookupProps = CompositionProps

const definition = {
  name: 'FleetLookup',
  group: 'app-fleet',
  title: 'Item lookup | Fleet management',
  preset: ['finder'],
} as const

export function FleetLookupView(props: FleetLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
