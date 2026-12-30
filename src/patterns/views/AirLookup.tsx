import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Air quality. Supply a profile with three objects and three stages. */
export type AirLookupProps = CompositionProps

const definition = {
  name: 'AirLookup',
  group: 'app-air',
  title: 'Item lookup | Air quality',
  preset: ['finder'],
} as const

export function AirLookupView(props: AirLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
