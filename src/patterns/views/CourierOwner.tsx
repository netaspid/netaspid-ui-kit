import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierOwnerProps = CompositionProps

const definition = {
  name: 'CourierOwner',
  group: 'app-courier',
  title: 'Assignee selection | Courier delivery',
  preset: ['assign'],
} as const

export function CourierOwnerView(props: CourierOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
