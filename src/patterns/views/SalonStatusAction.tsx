import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Salons and services. Supply a profile with three objects and three stages. */
export type SalonStatusActionProps = CompositionProps

const definition = {
  name: 'SalonStatusAction',
  group: 'app-salon',
  title: 'Status action | Salons and services',
  preset: ['action'],
} as const

export function SalonStatusActionView(props: SalonStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
