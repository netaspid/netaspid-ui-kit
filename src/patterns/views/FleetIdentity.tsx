import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Fleet management. Supply a profile with three objects and three stages. */
export type FleetIdentityProps = CompositionProps

const definition = {
  name: 'FleetIdentity',
  group: 'app-fleet',
  title: 'Item details | Fleet management',
  preset: ['identity'],
} as const

export function FleetIdentityView(props: FleetIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
