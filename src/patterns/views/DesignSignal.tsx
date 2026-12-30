import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Designing. Supply a profile with three objects and three stages. */
export type DesignSignalProps = CompositionProps

const definition = {
  name: 'DesignSignal',
  group: 'app-design',
  title: 'Analytics dashboard | Designing',
  preset: ['trend'],
} as const

export function DesignSignalView(props: DesignSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
