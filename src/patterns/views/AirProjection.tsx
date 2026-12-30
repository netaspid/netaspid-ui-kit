import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Air quality. Supply a profile with three objects and three stages. */
export type AirProjectionProps = CompositionProps

const definition = {
  name: 'AirProjection',
  group: 'app-air',
  title: 'Period forecast | Air quality',
  preset: ['forecast'],
} as const

export function AirProjectionView(props: AirProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
