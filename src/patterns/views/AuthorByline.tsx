import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Signature of the author. Override the default label and options through props. */
export type AuthorBylineProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'AuthorByline',
  group: 'web',
  title: 'Signature of the author',
  preset: ['person', 'Editorial', ['Mira Lee', 'Ilya Mironov']],
} as const

export function AuthorBylineView(props: AuthorBylineProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
