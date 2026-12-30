import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Fleet management. Supply a profile with three objects and three stages. */
export type FleetPairProps = CompositionProps

const definition = {
  name: 'FleetPair',
  group: 'app-fleet',
  title: 'Record comparison | Fleet management',
  preset: ['compare'],
} as const

export function FleetPairView(props: FleetPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
