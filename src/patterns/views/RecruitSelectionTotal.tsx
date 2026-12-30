import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitSelectionTotalProps = CompositionProps

const definition = {
  name: 'RecruitSelectionTotal',
  group: 'app-recruit',
  title: 'Selection total | Staff selection',
  preset: ['sum'],
} as const

export function RecruitSelectionTotalView(props: RecruitSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
