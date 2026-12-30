import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Salons and services. Supply a profile with three objects and three stages. */
export type SalonSelectionTotalProps = CompositionProps

const definition = {
  name: 'SalonSelectionTotal',
  group: 'app-salon',
  title: 'Selection total | Salons and services',
  preset: ['sum'],
} as const

export function SalonSelectionTotalView(props: SalonSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
