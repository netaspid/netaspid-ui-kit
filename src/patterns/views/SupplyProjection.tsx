import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Procurement. Supply a profile with three objects and three stages. */
export type SupplyProjectionProps = CompositionProps

const definition = {
  name: 'SupplyProjection',
  group: 'app-supply',
  title: 'Period forecast | Procurement',
  preset: ['forecast'],
} as const

export function SupplyProjectionView(props: SupplyProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
