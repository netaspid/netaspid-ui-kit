import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Air quality. Supply a profile with three objects and three stages. */
export type AirShareProps = CompositionProps

const definition = {
  name: 'AirShare',
  group: 'app-air',
  title: 'Metric breakdown | Air quality',
  preset: ['split'],
} as const

export function AirShareView(props: AirShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
