import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitRelationProps = CompositionProps

const definition = {
  name: 'RecruitRelation',
  group: 'app-recruit',
  title: 'Related item | Staff selection',
  preset: ['relation'],
} as const

export function RecruitRelationView(props: RecruitRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
