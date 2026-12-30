import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Transportation. Supply a profile with three objects and three stages. */
export type CargoOwnerProps = CompositionProps

const definition = {
  name: 'CargoOwner',
  group: 'app-cargo',
  title: 'Assignee selection | Transportation',
  preset: ['assign'],
} as const

export function CargoOwnerView(props: CargoOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
