import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitValueFieldProps = CompositionProps

const definition = {
  name: 'RecruitValueField',
  group: 'app-recruit',
  title: 'Baseline deviation | Staff selection',
  preset: ['unit'],
} as const

export function RecruitValueFieldView(props: RecruitValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
