import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Transportation. Supply a profile with three objects and three stages. */
export type CargoSignalProps = CompositionProps

const definition = {
  name: 'CargoSignal',
  group: 'app-cargo',
  title: 'Analytics dashboard | Transportation',
  preset: ['trend'],
} as const

export function CargoSignalView(props: CargoSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
