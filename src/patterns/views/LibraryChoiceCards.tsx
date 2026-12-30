import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Regime / Library. Supply a profile with three objects and three stages. */
export type LibraryChoiceCardsProps = CompositionProps & NavigationProps

const definition = {
  name: 'LibraryChoiceCards',
  group: 'app-library',
  title: 'Regime | Library',
  preset: ['special5'],
} as const

export function LibraryChoiceCardsView(props: LibraryChoiceCardsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
