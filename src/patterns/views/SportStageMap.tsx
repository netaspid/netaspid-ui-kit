import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Sports clubs. Supply a profile with three objects and three stages. */
export type SportStageMapProps = CompositionProps

const definition = {
  name: 'SportStageMap',
  group: 'app-sport',
  title: 'Transition matrix | Sports clubs',
  preset: ['matrix'],
} as const

export function SportStageMapView(props: SportStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
