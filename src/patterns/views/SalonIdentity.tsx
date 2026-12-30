import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Salons and services. Supply a profile with three objects and three stages. */
export type SalonIdentityProps = CompositionProps

const definition = {
  name: 'SalonIdentity',
  group: 'app-salon',
  title: 'Item details | Salons and services',
  preset: ['identity'],
} as const

export function SalonIdentityView(props: SalonIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
