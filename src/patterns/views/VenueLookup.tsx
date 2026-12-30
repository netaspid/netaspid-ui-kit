import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueLookupProps = CompositionProps

const definition = {
  name: 'VenueLookup',
  group: 'app-venue',
  title: 'Item lookup | Tickets and events',
  preset: ['finder'],
} as const

export function VenueLookupView(props: VenueLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
