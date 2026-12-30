import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Support. Supply a profile with three objects and three stages. */
export type SupportProjectionProps = CompositionProps

const definition = {
  name: 'SupportProjection',
  group: 'app-support',
  title: 'Period forecast | Support',
  preset: ['forecast'],
} as const

export function SupportProjectionView(props: SupportProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
