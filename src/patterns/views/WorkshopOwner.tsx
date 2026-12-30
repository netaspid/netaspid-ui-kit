import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Production. Supply a profile with three objects and three stages. */
export type WorkshopOwnerProps = CompositionProps

const definition = {
  name: 'WorkshopOwner',
  group: 'app-workshop',
  title: 'Assignee selection | Production',
  preset: ['assign'],
} as const

export function WorkshopOwnerView(props: WorkshopOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
