import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitProjectionProps = CompositionProps

const definition = {
  name: 'RecruitProjection',
  group: 'app-recruit',
  title: 'Period forecast | Staff selection',
  preset: ['forecast'],
} as const

export function RecruitProjectionView(props: RecruitProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
