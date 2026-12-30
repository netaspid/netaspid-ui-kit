import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsSignalProps = CompositionProps

const definition = {
  name: 'ReturnsSignal',
  group: 'app-returns',
  title: 'Analytics dashboard | Reverse logistics',
  preset: ['trend'],
} as const

export function ReturnsSignalView(props: ReturnsSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
