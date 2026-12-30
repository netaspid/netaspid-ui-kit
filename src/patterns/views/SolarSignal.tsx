import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Solar power. Supply a profile with three objects and three stages. */
export type SolarSignalProps = CompositionProps

const definition = {
  name: 'SolarSignal',
  group: 'app-solar',
  title: 'Analytics dashboard | Solar power',
  preset: ['trend'],
} as const

export function SolarSignalView(props: SolarSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
