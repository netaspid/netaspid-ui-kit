import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Insurance. Supply a profile with three objects and three stages. */
export type PolicySignalProps = CompositionProps

const definition = {
  name: 'PolicySignal',
  group: 'app-policy',
  title: 'Analytics dashboard | Insurance',
  preset: ['trend'],
} as const

export function PolicySignalView(props: PolicySignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
