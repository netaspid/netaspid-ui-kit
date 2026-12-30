import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Greenhouses. Supply a profile with three objects and three stages. */
export type AgroOwnerProps = CompositionProps

const definition = {
  name: 'AgroOwner',
  group: 'app-agro',
  title: 'Assignee selection | Greenhouses',
  preset: ['assign'],
} as const

export function AgroOwnerView(props: AgroOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
