import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Insurance. Supply a profile with three objects and three stages. */
export type PolicyPairProps = CompositionProps

const definition = {
  name: 'PolicyPair',
  group: 'app-policy',
  title: 'Record comparison | Insurance',
  preset: ['compare'],
} as const

export function PolicyPairView(props: PolicyPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
