import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Photo studios. Supply a profile with three objects and three stages. */
export type StudioThresholdProps = CompositionProps

const definition = {
  name: 'StudioThreshold',
  group: 'app-studio',
  title: 'Threshold check | Photo studios',
  preset: ['limit'],
} as const

export function StudioThresholdView(props: StudioThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
