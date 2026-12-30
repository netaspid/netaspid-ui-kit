import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Regime / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseChoiceCardsProps = CompositionProps & NavigationProps

const definition = {
  name: 'LicenseChoiceCards',
  group: 'app-license',
  title: 'Regime | Subscriptions and licences',
  preset: ['special5'],
} as const

export function LicenseChoiceCardsView(props: LicenseChoiceCardsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
