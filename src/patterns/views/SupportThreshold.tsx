import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Support. Supply a profile with three objects and three stages. */
export type SupportThresholdProps = CompositionProps

const definition = {
  name: 'SupportThreshold',
  group: 'app-support',
  title: 'Threshold check | Support',
  preset: ['limit'],
} as const

export function SupportThresholdView(props: SupportThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
