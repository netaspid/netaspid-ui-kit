import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Tickets and events. Supply a profile with three objects and three stages. */
export type VenueIdentityProps = CompositionProps

const definition = {
  name: 'VenueIdentity',
  group: 'app-venue',
  title: 'Item details | Tickets and events',
  preset: ['identity'],
} as const

export function VenueIdentityView(props: VenueIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
