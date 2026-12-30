import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Charity. Supply a profile with three objects and three stages. */
export type FundChecklistProps = CompositionProps

const definition = {
  name: 'FundChecklist',
  group: 'app-fund',
  title: 'Completeness check | Charity',
  preset: ['quality'],
} as const

export function FundChecklistView(props: FundChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
