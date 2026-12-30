import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Solar power. Supply a profile with three objects and three stages. */
export type SolarLookupProps = CompositionProps

const definition = {
  name: 'SolarLookup',
  group: 'app-solar',
  title: 'Item lookup | Solar power',
  preset: ['finder'],
} as const

export function SolarLookupView(props: SolarLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
