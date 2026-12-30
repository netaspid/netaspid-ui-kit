import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierPairProps = CompositionProps

const definition = {
  name: 'CourierPair',
  group: 'app-courier',
  title: 'Record comparison | Courier delivery',
  preset: ['compare'],
} as const

export function CourierPairView(props: CourierPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
