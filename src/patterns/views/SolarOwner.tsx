import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Solar power. Supply a profile with three objects and three stages. */
export type SolarOwnerProps = CompositionProps

const definition = {
  name: 'SolarOwner',
  group: 'app-solar',
  title: 'Assignee selection | Solar power',
  preset: ['assign'],
} as const

export function SolarOwnerView(props: SolarOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
