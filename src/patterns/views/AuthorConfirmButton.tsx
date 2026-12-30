import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Confirmation / Publisher. Supply a profile with three objects and three stages. */
export type AuthorConfirmButtonProps = CompositionProps & NavigationProps

const definition = {
  name: 'AuthorConfirmButton',
  group: 'app-author',
  title: 'Confirmation | Publisher',
  preset: ['special3'],
} as const

export function AuthorConfirmButtonView(props: AuthorConfirmButtonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
