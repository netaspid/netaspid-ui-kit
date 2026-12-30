import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Production. Supply a profile with three objects and three stages. */
export type WorkshopRelationProps = CompositionProps

const definition = {
  name: 'WorkshopRelation',
  group: 'app-workshop',
  title: 'Related item | Production',
  preset: ['relation'],
} as const

export function WorkshopRelationView(props: WorkshopRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
