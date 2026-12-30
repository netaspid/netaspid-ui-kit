import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Water supply. Supply a profile with three objects and three stages. */
export type WaterOwnerProps = CompositionProps

const definition = {
  name: 'WaterOwner',
  group: 'app-water',
  title: 'Assignee selection | Water supply',
  preset: ['assign'],
} as const

export function WaterOwnerView(props: WaterOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
