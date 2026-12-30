import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Printing. Supply a profile with three objects and three stages. */
export type PrintLookupProps = CompositionProps

const definition = {
  name: 'PrintLookup',
  group: 'app-print',
  title: 'Item lookup | Printing',
  preset: ['finder'],
} as const

export function PrintLookupView(props: PrintLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
