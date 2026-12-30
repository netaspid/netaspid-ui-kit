import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Review / Publisher. Supply a profile with three objects and three stages. */
export type AuthorTriStateCheckboxProps = CompositionProps & NavigationProps

const definition = {
  name: 'AuthorTriStateCheckbox',
  group: 'app-author',
  title: 'Review | Publisher',
  preset: ['special1'],
} as const

export function AuthorTriStateCheckboxView(props: AuthorTriStateCheckboxProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
