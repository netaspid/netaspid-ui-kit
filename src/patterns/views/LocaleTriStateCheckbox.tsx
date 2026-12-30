import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Review / Translations. Supply a profile with three objects and three stages. */
export type LocaleTriStateCheckboxProps = CompositionProps & NavigationProps

const definition = {
  name: 'LocaleTriStateCheckbox',
  group: 'app-locale',
  title: 'Review | Translations',
  preset: ['special1'],
} as const

export function LocaleTriStateCheckboxView(props: LocaleTriStateCheckboxProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
