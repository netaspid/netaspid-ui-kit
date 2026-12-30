import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Regime / Team resources. Supply a profile with three objects and three stages. */
export type SprintChoiceCardsProps = CompositionProps & NavigationProps

const definition = {
  name: 'SprintChoiceCards',
  group: 'app-sprint',
  title: 'Regime | Team resources',
  preset: ['special5'],
} as const

export function SprintChoiceCardsView(props: SprintChoiceCardsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
