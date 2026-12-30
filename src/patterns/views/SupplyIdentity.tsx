import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Procurement. Supply a profile with three objects and three stages. */
export type SupplyIdentityProps = CompositionProps

const definition = {
  name: 'SupplyIdentity',
  group: 'app-supply',
  title: 'Item details | Procurement',
  preset: ['identity'],
} as const

export function SupplyIdentityView(props: SupplyIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
