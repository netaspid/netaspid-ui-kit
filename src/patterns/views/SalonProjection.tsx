import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Salons and services. Supply a profile with three objects and three stages. */
export type SalonProjectionProps = CompositionProps

const definition = {
  name: 'SalonProjection',
  group: 'app-salon',
  title: 'Period forecast | Salons and services',
  preset: ['forecast'],
} as const

export function SalonProjectionView(props: SalonProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
