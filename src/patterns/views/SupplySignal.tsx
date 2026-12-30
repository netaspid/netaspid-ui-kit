import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Procurement. Supply a profile with three objects and three stages. */
export type SupplySignalProps = CompositionProps

const definition = {
  name: 'SupplySignal',
  group: 'app-supply',
  title: 'Analytics dashboard | Procurement',
  preset: ['trend'],
} as const

export function SupplySignalView(props: SupplySignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
