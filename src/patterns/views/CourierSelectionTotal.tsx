import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierSelectionTotalProps = CompositionProps

const definition = {
  name: 'CourierSelectionTotal',
  group: 'app-courier',
  title: 'Selection total | Courier delivery',
  preset: ['sum'],
} as const

export function CourierSelectionTotalView(props: CourierSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
