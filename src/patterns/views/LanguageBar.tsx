import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Keyboard language. Override the default label and options through props. */
export type LanguageBarProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'LanguageBar',
  group: 'os',
  title: 'Keyboard language',
  preset: ['seg', 'Layout', ['Russ', 'ENG', 'DEU']],
} as const

export function LanguageBarView(props: LanguageBarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
