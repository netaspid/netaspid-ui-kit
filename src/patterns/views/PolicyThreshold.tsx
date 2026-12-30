import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Insurance. Supply a profile with three objects and three stages. */
export type PolicyThresholdProps = CompositionProps

const definition = {
  name: 'PolicyThreshold',
  group: 'app-policy',
  title: 'Threshold check | Insurance',
  preset: ['limit'],
} as const

export function PolicyThresholdView(props: PolicyThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
