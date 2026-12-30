import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Solar power. Supply a profile with three objects and three stages. */
export type SolarSelectionTotalProps = CompositionProps

const definition = {
  name: 'SolarSelectionTotal',
  group: 'app-solar',
  title: 'Selection total | Solar power',
  preset: ['sum'],
} as const

export function SolarSelectionTotalView(props: SolarSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
