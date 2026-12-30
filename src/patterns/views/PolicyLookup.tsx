import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Insurance. Supply a profile with three objects and three stages. */
export type PolicyLookupProps = CompositionProps

const definition = {
  name: 'PolicyLookup',
  group: 'app-policy',
  title: 'Item lookup | Insurance',
  preset: ['finder'],
} as const

export function PolicyLookupView(props: PolicyLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
