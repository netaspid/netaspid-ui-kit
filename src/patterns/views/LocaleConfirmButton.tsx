import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Confirmation / Translations. Supply a profile with three objects and three stages. */
export type LocaleConfirmButtonProps = CompositionProps & NavigationProps

const definition = {
  name: 'LocaleConfirmButton',
  group: 'app-locale',
  title: 'Confirmation | Translations',
  preset: ['special3'],
} as const

export function LocaleConfirmButtonView(props: LocaleConfirmButtonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
