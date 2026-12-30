import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Procurement. Supply a profile with three objects and three stages. */
export type SupplySelectionTotalProps = CompositionProps

const definition = {
  name: 'SupplySelectionTotal',
  group: 'app-supply',
  title: 'Selection total | Procurement',
  preset: ['sum'],
} as const

export function SupplySelectionTotalView(props: SupplySelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
