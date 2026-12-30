import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Procurement. Supply a profile with three objects and three stages. */
export type SupplyValueFieldProps = CompositionProps

const definition = {
  name: 'SupplyValueField',
  group: 'app-supply',
  title: 'Baseline deviation | Procurement',
  preset: ['unit'],
} as const

export function SupplyValueFieldView(props: SupplyValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
