import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Publisher. Supply a profile with three objects and three stages. */
export type AuthorThresholdProps = CompositionProps

const definition = {
  name: 'AuthorThreshold',
  group: 'app-author',
  title: 'Threshold check | Publisher',
  preset: ['limit'],
} as const

export function AuthorThresholdView(props: AuthorThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
