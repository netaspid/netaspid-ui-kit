import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitStatusActionProps = CompositionProps

const definition = {
  name: 'RecruitStatusAction',
  group: 'app-recruit',
  title: 'Status action | Staff selection',
  preset: ['action'],
} as const

export function RecruitStatusActionView(props: RecruitStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
