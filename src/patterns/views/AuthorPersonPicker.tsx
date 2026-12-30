import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Expert / Publisher. Supply a profile with three objects and three stages. */
export type AuthorPersonPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'AuthorPersonPicker',
  group: 'app-author',
  title: 'Expert | Publisher',
  preset: ['special5'],
} as const

export function AuthorPersonPickerView(props: AuthorPersonPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
