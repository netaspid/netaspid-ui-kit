import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Autoservice. Supply a profile with three objects and three stages. */
export type GarageSignalProps = CompositionProps

const definition = {
  name: 'GarageSignal',
  group: 'app-garage',
  title: 'Analytics dashboard | Autoservice',
  preset: ['trend'],
} as const

export function GarageSignalView(props: GarageSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
