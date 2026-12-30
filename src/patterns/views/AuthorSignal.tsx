import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Publisher. Supply a profile with three objects and three stages. */
export type AuthorSignalProps = CompositionProps

const definition = {
  name: 'AuthorSignal',
  group: 'app-author',
  title: 'Analytics dashboard | Publisher',
  preset: ['trend'],
} as const

export function AuthorSignalView(props: AuthorSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
