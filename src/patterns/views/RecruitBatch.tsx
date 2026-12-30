import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitBatchProps = CompositionProps

const definition = {
  name: 'RecruitBatch',
  group: 'app-recruit',
  title: 'Batch operation | Staff selection',
  preset: ['bulk'],
} as const

export function RecruitBatchView(props: RecruitBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
