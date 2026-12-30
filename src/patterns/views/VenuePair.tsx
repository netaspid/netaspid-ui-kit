import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Tickets and events. Supply a profile with three objects and three stages. */
export type VenuePairProps = CompositionProps

const definition = {
  name: 'VenuePair',
  group: 'app-venue',
  title: 'Record comparison | Tickets and events',
  preset: ['compare'],
} as const

export function VenuePairView(props: VenuePairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
