import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitThresholdProps = CompositionProps

const definition = {
  name: 'RecruitThreshold',
  group: 'app-recruit',
  title: 'Threshold check | Staff selection',
  preset: ['limit'],
} as const

export function RecruitThresholdView(props: RecruitThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
