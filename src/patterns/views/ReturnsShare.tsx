import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Reverse logistics. Supply a profile with three objects and three stages. */
export type ReturnsShareProps = CompositionProps

const definition = {
  name: 'ReturnsShare',
  group: 'app-returns',
  title: 'Metric breakdown | Reverse logistics',
  preset: ['split'],
} as const

export function ReturnsShareView(props: ReturnsShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
