import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Regime / Rental of equipment. Supply a profile with three objects and three stages. */
export type RentalChoiceCardsProps = CompositionProps & NavigationProps

const definition = {
  name: 'RentalChoiceCards',
  group: 'app-rental',
  title: 'Regime | Rental of equipment',
  preset: ['special5'],
} as const

export function RentalChoiceCardsView(props: RentalChoiceCardsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
