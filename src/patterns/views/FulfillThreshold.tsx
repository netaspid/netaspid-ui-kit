import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillThresholdProps = CompositionProps

const definition = {
  name: 'FulfillThreshold',
  group: 'app-fulfill',
  title: 'Threshold check | Warehouse and equipment',
  preset: ['limit'],
} as const

export function FulfillThresholdView(props: FulfillThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
