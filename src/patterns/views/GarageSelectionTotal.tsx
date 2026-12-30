import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Autoservice. Supply a profile with three objects and three stages. */
export type GarageSelectionTotalProps = CompositionProps

const definition = {
  name: 'GarageSelectionTotal',
  group: 'app-garage',
  title: 'Selection total | Autoservice',
  preset: ['sum'],
} as const

export function GarageSelectionTotalView(props: GarageSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
