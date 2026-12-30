import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitShareProps = CompositionProps

const definition = {
  name: 'RecruitShare',
  group: 'app-recruit',
  title: 'Metric breakdown | Staff selection',
  preset: ['split'],
} as const

export function RecruitShareView(props: RecruitShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
