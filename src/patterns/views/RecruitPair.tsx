import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitPairProps = CompositionProps

const definition = {
  name: 'RecruitPair',
  group: 'app-recruit',
  title: 'Record comparison | Staff selection',
  preset: ['compare'],
} as const

export function RecruitPairView(props: RecruitPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
