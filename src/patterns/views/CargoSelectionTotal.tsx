import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Transportation. Supply a profile with three objects and three stages. */
export type CargoSelectionTotalProps = CompositionProps

const definition = {
  name: 'CargoSelectionTotal',
  group: 'app-cargo',
  title: 'Selection total | Transportation',
  preset: ['sum'],
} as const

export function CargoSelectionTotalView(props: CargoSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
