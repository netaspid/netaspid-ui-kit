import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Insurance. Supply a profile with three objects and three stages. */
export type PolicyIdentityProps = CompositionProps

const definition = {
  name: 'PolicyIdentity',
  group: 'app-policy',
  title: 'Item details | Insurance',
  preset: ['identity'],
} as const

export function PolicyIdentityView(props: PolicyIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
