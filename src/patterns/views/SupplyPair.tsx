import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Procurement. Supply a profile with three objects and three stages. */
export type SupplyPairProps = CompositionProps

const definition = {
  name: 'SupplyPair',
  group: 'app-supply',
  title: 'Record comparison | Procurement',
  preset: ['compare'],
} as const

export function SupplyPairView(props: SupplyPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
