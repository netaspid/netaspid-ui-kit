import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Insurance. Supply a profile with three objects and three stages. */
export type PolicySelectionTotalProps = CompositionProps

const definition = {
  name: 'PolicySelectionTotal',
  group: 'app-policy',
  title: 'Selection total | Insurance',
  preset: ['sum'],
} as const

export function PolicySelectionTotalView(props: PolicySelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
