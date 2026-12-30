import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitOwnerProps = CompositionProps

const definition = {
  name: 'RecruitOwner',
  group: 'app-recruit',
  title: 'Assignee selection | Staff selection',
  preset: ['assign'],
} as const

export function RecruitOwnerView(props: RecruitOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
