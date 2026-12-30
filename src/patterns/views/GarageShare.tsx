import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Autoservice. Supply a profile with three objects and three stages. */
export type GarageShareProps = CompositionProps

const definition = {
  name: 'GarageShare',
  group: 'app-garage',
  title: 'Metric breakdown | Autoservice',
  preset: ['split'],
} as const

export function GarageShareView(props: GarageShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
