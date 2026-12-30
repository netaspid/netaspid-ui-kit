import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Regime / Charity. Supply a profile with three objects and three stages. */
export type FundChoiceCardsProps = CompositionProps & NavigationProps

const definition = {
  name: 'FundChoiceCards',
  group: 'app-fund',
  title: 'Regime | Charity',
  preset: ['special5'],
} as const

export function FundChoiceCardsView(props: FundChoiceCardsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
