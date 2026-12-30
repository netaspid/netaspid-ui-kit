import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Designing. Supply a profile with three objects and three stages. */
export type DesignThresholdProps = CompositionProps

const definition = {
  name: 'DesignThreshold',
  group: 'app-design',
  title: 'Threshold check | Designing',
  preset: ['limit'],
} as const

export function DesignThresholdView(props: DesignThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
