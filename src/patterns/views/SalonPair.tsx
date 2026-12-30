import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Salons and services. Supply a profile with three objects and three stages. */
export type SalonPairProps = CompositionProps

const definition = {
  name: 'SalonPair',
  group: 'app-salon',
  title: 'Record comparison | Salons and services',
  preset: ['compare'],
} as const

export function SalonPairView(props: SalonPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
