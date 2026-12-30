import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Salons and services. Supply a profile with three objects and three stages. */
export type SalonLookupProps = CompositionProps

const definition = {
  name: 'SalonLookup',
  group: 'app-salon',
  title: 'Item lookup | Salons and services',
  preset: ['finder'],
} as const

export function SalonLookupView(props: SalonLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
