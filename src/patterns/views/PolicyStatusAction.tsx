import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Insurance. Supply a profile with three objects and three stages. */
export type PolicyStatusActionProps = CompositionProps

const definition = {
  name: 'PolicyStatusAction',
  group: 'app-policy',
  title: 'Status action | Insurance',
  preset: ['action'],
} as const

export function PolicyStatusActionView(props: PolicyStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
