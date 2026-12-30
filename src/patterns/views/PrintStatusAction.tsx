import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Printing. Supply a profile with three objects and three stages. */
export type PrintStatusActionProps = CompositionProps

const definition = {
  name: 'PrintStatusAction',
  group: 'app-print',
  title: 'Status action | Printing',
  preset: ['action'],
} as const

export function PrintStatusActionView(props: PrintStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
