import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Salons and services. Supply a profile with three objects and three stages. */
export type SalonSignalProps = CompositionProps

const definition = {
  name: 'SalonSignal',
  group: 'app-salon',
  title: 'Analytics dashboard | Salons and services',
  preset: ['trend'],
} as const

export function SalonSignalView(props: SalonSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
