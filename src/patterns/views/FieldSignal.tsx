import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / On-site service. Supply a profile with three objects and three stages. */
export type FieldSignalProps = CompositionProps

const definition = {
  name: 'FieldSignal',
  group: 'app-field',
  title: 'Analytics dashboard | On-site service',
  preset: ['trend'],
} as const

export function FieldSignalView(props: FieldSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
