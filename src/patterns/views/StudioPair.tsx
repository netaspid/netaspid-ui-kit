import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Photo studios. Supply a profile with three objects and three stages. */
export type StudioPairProps = CompositionProps

const definition = {
  name: 'StudioPair',
  group: 'app-studio',
  title: 'Record comparison | Photo studios',
  preset: ['compare'],
} as const

export function StudioPairView(props: StudioPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
