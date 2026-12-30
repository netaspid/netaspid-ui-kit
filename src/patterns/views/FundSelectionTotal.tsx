import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Charity. Supply a profile with three objects and three stages. */
export type FundSelectionTotalProps = CompositionProps

const definition = {
  name: 'FundSelectionTotal',
  group: 'app-fund',
  title: 'Selection total | Charity',
  preset: ['sum'],
} as const

export function FundSelectionTotalView(props: FundSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
