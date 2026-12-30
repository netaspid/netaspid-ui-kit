import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildStageMapProps = CompositionProps

const definition = {
  name: 'BuildStageMap',
  group: 'app-build',
  title: 'Transition matrix | Assembling systems',
  preset: ['matrix'],
} as const

export function BuildStageMapView(props: BuildStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
