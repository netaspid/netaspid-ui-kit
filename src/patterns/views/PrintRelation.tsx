import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Printing. Supply a profile with three objects and three stages. */
export type PrintRelationProps = CompositionProps

const definition = {
  name: 'PrintRelation',
  group: 'app-print',
  title: 'Related item | Printing',
  preset: ['relation'],
} as const

export function PrintRelationView(props: PrintRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
