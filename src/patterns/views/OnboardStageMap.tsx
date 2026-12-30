import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardStageMapProps = CompositionProps

const definition = {
  name: 'OnboardStageMap',
  group: 'app-onboard',
  title: 'Transition matrix | Staff adaptation',
  preset: ['matrix'],
} as const

export function OnboardStageMapView(props: OnboardStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
