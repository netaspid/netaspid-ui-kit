import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / On-site service. Supply a profile with three objects and three stages. */
export type FieldThresholdProps = CompositionProps

const definition = {
  name: 'FieldThreshold',
  group: 'app-field',
  title: 'Threshold check | On-site service',
  preset: ['limit'],
} as const

export function FieldThresholdView(props: FieldThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
