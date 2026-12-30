import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Regime / Banking. Supply a profile with three objects and three stages. */
export type AccountChoiceCardsProps = CompositionProps & NavigationProps

const definition = {
  name: 'AccountChoiceCards',
  group: 'app-account',
  title: 'Regime | Banking',
  preset: ['special5'],
} as const

export function AccountChoiceCardsView(props: AccountChoiceCardsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
