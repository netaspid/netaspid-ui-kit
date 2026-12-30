import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Support. Supply a profile with three objects and three stages. */
export type SupportSelectionTotalProps = CompositionProps

const definition = {
  name: 'SupportSelectionTotal',
  group: 'app-support',
  title: 'Selection total | Support',
  preset: ['sum'],
} as const

export function SupportSelectionTotalView(props: SupportSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
