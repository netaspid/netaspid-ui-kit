import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Share / Procurement. Supply a profile with three objects and three stages. */
export type SupplyPercentInputProps = CompositionProps & NavigationProps

const definition = {
  name: 'SupplyPercentInput',
  group: 'app-supply',
  title: 'Share | Procurement',
  preset: ['special1'],
} as const

export function SupplyPercentInputView(props: SupplyPercentInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
