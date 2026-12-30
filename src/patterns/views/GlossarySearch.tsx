import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Dictionary of terms. Override the default label and options through props. */
export type GlossarySearchProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'GlossarySearch',
  group: 'web',
  title: 'Dictionary of terms',
  preset: ['search', 'Concepts', ['Track', 'Rhythm', 'Contrast', 'Module']],
} as const

export function GlossarySearchView(props: GlossarySearchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
