import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Procurement. Supply a profile with three objects and three stages. */
export type SupplyShareProps = CompositionProps

const definition = {
  name: 'SupplyShare',
  group: 'app-supply',
  title: 'Metric breakdown | Procurement',
  preset: ['split'],
} as const

export function SupplyShareView(props: SupplyShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
