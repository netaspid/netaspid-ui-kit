import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Regime / Media planning. Supply a profile with three objects and three stages. */
export type MediaChoiceCardsProps = CompositionProps & NavigationProps

const definition = {
  name: 'MediaChoiceCards',
  group: 'app-media',
  title: 'Regime | Media planning',
  preset: ['special5'],
} as const

export function MediaChoiceCardsView(props: MediaChoiceCardsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
