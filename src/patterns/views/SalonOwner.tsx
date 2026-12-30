import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Salons and services. Supply a profile with three objects and three stages. */
export type SalonOwnerProps = CompositionProps

const definition = {
  name: 'SalonOwner',
  group: 'app-salon',
  title: 'Assignee selection | Salons and services',
  preset: ['assign'],
} as const

export function SalonOwnerView(props: SalonOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
