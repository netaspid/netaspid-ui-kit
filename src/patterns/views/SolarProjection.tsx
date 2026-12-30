import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Solar power. Supply a profile with three objects and three stages. */
export type SolarProjectionProps = CompositionProps

const definition = {
  name: 'SolarProjection',
  group: 'app-solar',
  title: 'Period forecast | Solar power',
  preset: ['forecast'],
} as const

export function SolarProjectionView(props: SolarProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
