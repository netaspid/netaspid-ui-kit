import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Token request. Override the default label and options through props. */
export type SearchTokensProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'SearchTokens',
  group: 'forms',
  title: 'Token request',
  preset: ['tokens', 'Challenges', ['Project Lighthouse', 'Mine', 'Urgently']],
} as const

export function SearchTokensView(props: SearchTokensProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
