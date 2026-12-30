import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Procurement. Supply a profile with three objects and three stages. */
export type SupplyLookupProps = CompositionProps

const definition = {
  name: 'SupplyLookup',
  group: 'app-supply',
  title: 'Item lookup | Procurement',
  preset: ['finder'],
} as const

export function SupplyLookupView(props: SupplyLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
