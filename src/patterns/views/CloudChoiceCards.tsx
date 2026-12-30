import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Regime / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudChoiceCardsProps = CompositionProps & NavigationProps

const definition = {
  name: 'CloudChoiceCards',
  group: 'app-cloud',
  title: 'Regime | Cloud resources',
  preset: ['special5'],
} as const

export function CloudChoiceCardsView(props: CloudChoiceCardsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
