import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Transportation. Supply a profile with three objects and three stages. */
export type CargoProjectionProps = CompositionProps

const definition = {
  name: 'CargoProjection',
  group: 'app-cargo',
  title: 'Period forecast | Transportation',
  preset: ['forecast'],
} as const

export function CargoProjectionView(props: CargoProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
