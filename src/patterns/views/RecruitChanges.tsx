import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitChangesProps = CompositionProps

const definition = {
  name: 'RecruitChanges',
  group: 'app-recruit',
  title: 'Change preview | Staff selection',
  preset: ['audit'],
} as const

export function RecruitChangesView(props: RecruitChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
