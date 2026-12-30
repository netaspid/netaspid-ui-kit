import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Insurance. Supply a profile with three objects and three stages. */
export type PolicyShareProps = CompositionProps

const definition = {
  name: 'PolicyShare',
  group: 'app-policy',
  title: 'Metric breakdown | Insurance',
  preset: ['split'],
} as const

export function PolicyShareView(props: PolicyShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
