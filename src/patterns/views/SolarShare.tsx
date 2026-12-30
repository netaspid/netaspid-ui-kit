import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Solar power. Supply a profile with three objects and three stages. */
export type SolarShareProps = CompositionProps

const definition = {
  name: 'SolarShare',
  group: 'app-solar',
  title: 'Metric breakdown | Solar power',
  preset: ['split'],
} as const

export function SolarShareView(props: SolarShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
