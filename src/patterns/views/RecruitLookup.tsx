import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitLookupProps = CompositionProps

const definition = {
  name: 'RecruitLookup',
  group: 'app-recruit',
  title: 'Item lookup | Staff selection',
  preset: ['finder'],
} as const

export function RecruitLookupView(props: RecruitLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
