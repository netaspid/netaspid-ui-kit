import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Regime / Procurement. Supply a profile with three objects and three stages. */
export type SupplyChoiceCardsProps = CompositionProps & NavigationProps

const definition = {
  name: 'SupplyChoiceCards',
  group: 'app-supply',
  title: 'Regime | Procurement',
  preset: ['special5'],
} as const

export function SupplyChoiceCardsView(props: SupplyChoiceCardsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
