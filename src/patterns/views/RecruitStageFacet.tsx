import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Stage filter / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitStageFacetProps = CompositionProps

const definition = {
  name: 'RecruitStageFacet',
  group: 'app-recruit',
  title: 'Stage filter | Staff selection',
  preset: ['facet'],
} as const

export function RecruitStageFacetView(props: RecruitStageFacetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
