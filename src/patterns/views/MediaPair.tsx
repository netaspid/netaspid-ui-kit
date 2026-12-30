import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Media planning. Supply a profile with three objects and three stages. */
export type MediaPairProps = CompositionProps

const definition = {
  name: 'MediaPair',
  group: 'app-media',
  title: 'Record comparison | Media planning',
  preset: ['compare'],
} as const

export function MediaPairView(props: MediaPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
