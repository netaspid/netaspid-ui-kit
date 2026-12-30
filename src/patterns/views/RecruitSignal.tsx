import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitSignalProps = CompositionProps

const definition = {
  name: 'RecruitSignal',
  group: 'app-recruit',
  title: 'Analytics dashboard | Staff selection',
  preset: ['trend'],
} as const

export function RecruitSignalView(props: RecruitSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
