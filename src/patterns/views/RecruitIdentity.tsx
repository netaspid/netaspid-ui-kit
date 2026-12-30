import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitIdentityProps = CompositionProps

const definition = {
  name: 'RecruitIdentity',
  group: 'app-recruit',
  title: 'Item details | Staff selection',
  preset: ['identity'],
} as const

export function RecruitIdentityView(props: RecruitIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
