import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierSignalProps = CompositionProps

const definition = {
  name: 'CourierSignal',
  group: 'app-courier',
  title: 'Analytics dashboard | Courier delivery',
  preset: ['trend'],
} as const

export function CourierSignalView(props: CourierSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
