import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsSelectionTotalProps = CompositionProps

const definition = {
  name: 'ReturnsSelectionTotal',
  group: 'app-returns',
  title: 'Selection total | Reverse logistics',
  preset: ['sum'],
} as const

export function ReturnsSelectionTotalView(props: ReturnsSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
