import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierShareProps = CompositionProps

const definition = {
  name: 'CourierShare',
  group: 'app-courier',
  title: 'Metric breakdown | Courier delivery',
  preset: ['split'],
} as const

export function CourierShareView(props: CourierShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
