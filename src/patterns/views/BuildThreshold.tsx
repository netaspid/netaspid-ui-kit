import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Assembling systems. Supply a profile with three objects and three stages. */
export type BuildThresholdProps = CompositionProps

const definition = {
  name: 'BuildThreshold',
  group: 'app-build',
  title: 'Threshold check | Assembling systems',
  preset: ['limit'],
} as const

export function BuildThresholdView(props: BuildThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
