import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillSignalProps = CompositionProps

const definition = {
  name: 'FulfillSignal',
  group: 'app-fulfill',
  title: 'Analytics dashboard | Warehouse and equipment',
  preset: ['trend'],
} as const

export function FulfillSignalView(props: FulfillSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
