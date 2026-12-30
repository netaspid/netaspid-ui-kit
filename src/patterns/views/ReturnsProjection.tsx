import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsProjectionProps = CompositionProps

const definition = {
  name: 'ReturnsProjection',
  group: 'app-returns',
  title: 'Period forecast | Reverse logistics',
  preset: ['forecast'],
} as const

export function ReturnsProjectionView(props: ReturnsProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
