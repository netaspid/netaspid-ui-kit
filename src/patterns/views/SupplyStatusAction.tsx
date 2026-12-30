import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Procurement. Supply a profile with three objects and three stages. */
export type SupplyStatusActionProps = CompositionProps

const definition = {
  name: 'SupplyStatusAction',
  group: 'app-supply',
  title: 'Status action | Procurement',
  preset: ['action'],
} as const

export function SupplyStatusActionView(props: SupplyStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
