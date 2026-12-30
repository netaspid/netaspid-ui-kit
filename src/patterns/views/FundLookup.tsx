import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Charity. Supply a profile with three objects and three stages. */
export type FundLookupProps = CompositionProps

const definition = {
  name: 'FundLookup',
  group: 'app-fund',
  title: 'Item lookup | Charity',
  preset: ['finder'],
} as const

export function FundLookupView(props: FundLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
