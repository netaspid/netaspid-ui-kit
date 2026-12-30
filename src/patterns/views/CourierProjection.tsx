import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierProjectionProps = CompositionProps

const definition = {
  name: 'CourierProjection',
  group: 'app-courier',
  title: 'Period forecast | Courier delivery',
  preset: ['forecast'],
} as const

export function CourierProjectionView(props: CourierProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
