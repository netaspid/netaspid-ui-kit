import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / On-site service. Supply a profile with three objects and three stages. */
export type FieldPairProps = CompositionProps

const definition = {
  name: 'FieldPair',
  group: 'app-field',
  title: 'Record comparison | On-site service',
  preset: ['compare'],
} as const

export function FieldPairView(props: FieldPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
