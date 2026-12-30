import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Autoservice. Supply a profile with three objects and three stages. */
export type GarageStatusActionProps = CompositionProps

const definition = {
  name: 'GarageStatusAction',
  group: 'app-garage',
  title: 'Status action | Autoservice',
  preset: ['action'],
} as const

export function GarageStatusActionView(props: GarageStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
