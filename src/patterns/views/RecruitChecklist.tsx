import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitChecklistProps = CompositionProps

const definition = {
  name: 'RecruitChecklist',
  group: 'app-recruit',
  title: 'Completeness check | Staff selection',
  preset: ['quality'],
} as const

export function RecruitChecklistView(props: RecruitChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
