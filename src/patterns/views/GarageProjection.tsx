import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Autoservice. Supply a profile with three objects and three stages. */
export type GarageProjectionProps = CompositionProps

const definition = {
  name: 'GarageProjection',
  group: 'app-garage',
  title: 'Period forecast | Autoservice',
  preset: ['forecast'],
} as const

export function GarageProjectionView(props: GarageProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
