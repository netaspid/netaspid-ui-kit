import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Printing. Supply a profile with three objects and three stages. */
export type PrintOwnerProps = CompositionProps

const definition = {
  name: 'PrintOwner',
  group: 'app-print',
  title: 'Assignee selection | Printing',
  preset: ['assign'],
} as const

export function PrintOwnerView(props: PrintOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
