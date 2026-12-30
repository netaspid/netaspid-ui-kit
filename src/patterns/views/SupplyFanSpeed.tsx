import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Regulator / Procurement. Supply a profile with three objects and three stages. */
export type SupplyFanSpeedProps = CompositionProps & NavigationProps

const definition = {
  name: 'SupplyFanSpeed',
  group: 'app-supply',
  title: 'Regulator | Procurement',
  preset: ['special4'],
} as const

export function SupplyFanSpeedView(props: SupplyFanSpeedProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
