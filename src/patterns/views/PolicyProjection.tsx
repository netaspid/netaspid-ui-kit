import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Insurance. Supply a profile with three objects and three stages. */
export type PolicyProjectionProps = CompositionProps

const definition = {
  name: 'PolicyProjection',
  group: 'app-policy',
  title: 'Period forecast | Insurance',
  preset: ['forecast'],
} as const

export function PolicyProjectionView(props: PolicyProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
