import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Transportation. Supply a profile with three objects and three stages. */
export type CargoLookupProps = CompositionProps

const definition = {
  name: 'CargoLookup',
  group: 'app-cargo',
  title: 'Item lookup | Transportation',
  preset: ['finder'],
} as const

export function CargoLookupView(props: CargoLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
