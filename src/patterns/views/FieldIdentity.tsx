import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / On-site service. Supply a profile with three objects and three stages. */
export type FieldIdentityProps = CompositionProps

const definition = {
  name: 'FieldIdentity',
  group: 'app-field',
  title: 'Item details | On-site service',
  preset: ['identity'],
} as const

export function FieldIdentityView(props: FieldIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
