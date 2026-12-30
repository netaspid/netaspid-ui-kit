import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Salons and services. Supply a profile with three objects and three stages. */
export type SalonChangesProps = CompositionProps

const definition = {
  name: 'SalonChanges',
  group: 'app-salon',
  title: 'Change preview | Salons and services',
  preset: ['audit'],
} as const

export function SalonChangesView(props: SalonChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
