import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Difference / Publisher. Supply a profile with three objects and three stages. */
export type AuthorDiffViewerProps = CompositionProps & NavigationProps

const definition = {
  name: 'AuthorDiffViewer',
  group: 'app-author',
  title: 'Difference | Publisher',
  preset: ['special0'],
} as const

export function AuthorDiffViewerView(props: AuthorDiffViewerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
