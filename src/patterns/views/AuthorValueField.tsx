import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Publisher. Supply a profile with three objects and three stages. */
export type AuthorValueFieldProps = CompositionProps

const definition = {
  name: 'AuthorValueField',
  group: 'app-author',
  title: 'Baseline deviation | Publisher',
  preset: ['unit'],
} as const

export function AuthorValueFieldView(props: AuthorValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
