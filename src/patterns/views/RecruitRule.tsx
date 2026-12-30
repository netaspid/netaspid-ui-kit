import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitRuleProps = CompositionProps

const definition = {
  name: 'RecruitRule',
  group: 'app-recruit',
  title: 'Selection rule | Staff selection',
  preset: ['filter'],
} as const

export function RecruitRuleView(props: RecruitRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
