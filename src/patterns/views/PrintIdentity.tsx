import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Printing. Supply a profile with three objects and three stages. */
export type PrintIdentityProps = CompositionProps

const definition = {
  name: 'PrintIdentity',
  group: 'app-print',
  title: 'Item details | Printing',
  preset: ['identity'],
} as const

export function PrintIdentityView(props: PrintIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
