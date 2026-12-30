import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierThresholdProps = CompositionProps

const definition = {
  name: 'CourierThreshold',
  group: 'app-courier',
  title: 'Threshold check | Courier delivery',
  preset: ['limit'],
} as const

export function CourierThresholdView(props: CourierThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
