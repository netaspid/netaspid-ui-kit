import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Warehouse and equipment. Supply a profile with three objects and three stages. */
export type FulfillLookupProps = CompositionProps

const definition = {
  name: 'FulfillLookup',
  group: 'app-fulfill',
  title: 'Item lookup | Warehouse and equipment',
  preset: ['finder'],
} as const

export function FulfillLookupView(props: FulfillLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
