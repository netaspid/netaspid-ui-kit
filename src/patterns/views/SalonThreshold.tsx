import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Salons and services. Supply a profile with three objects and three stages. */
export type SalonThresholdProps = CompositionProps

const definition = {
  name: 'SalonThreshold',
  group: 'app-salon',
  title: 'Threshold check | Salons and services',
  preset: ['limit'],
} as const

export function SalonThresholdView(props: SalonThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
