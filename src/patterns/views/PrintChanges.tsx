import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Printing. Supply a profile with three objects and three stages. */
export type PrintChangesProps = CompositionProps

const definition = {
  name: 'PrintChanges',
  group: 'app-print',
  title: 'Change preview | Printing',
  preset: ['audit'],
} as const

export function PrintChangesView(props: PrintChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
