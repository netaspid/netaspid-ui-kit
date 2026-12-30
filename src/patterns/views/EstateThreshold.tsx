import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Real estate. Supply a profile with three objects and three stages. */
export type EstateThresholdProps = CompositionProps

const definition = {
  name: 'EstateThreshold',
  group: 'app-estate',
  title: 'Threshold check | Real estate',
  preset: ['limit'],
} as const

export function EstateThresholdView(props: EstateThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
