import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Publisher. Supply a profile with three objects and three stages. */
export type AuthorStageMapProps = CompositionProps

const definition = {
  name: 'AuthorStageMap',
  group: 'app-author',
  title: 'Transition matrix | Publisher',
  preset: ['matrix'],
} as const

export function AuthorStageMapView(props: AuthorStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
