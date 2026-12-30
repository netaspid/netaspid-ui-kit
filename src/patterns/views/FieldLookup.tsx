import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / On-site service. Supply a profile with three objects and three stages. */
export type FieldLookupProps = CompositionProps

const definition = {
  name: 'FieldLookup',
  group: 'app-field',
  title: 'Item lookup | On-site service',
  preset: ['finder'],
} as const

export function FieldLookupView(props: FieldLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
