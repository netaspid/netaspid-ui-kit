import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Charity. Supply a profile with three objects and three stages. */
export type FundPairProps = CompositionProps

const definition = {
  name: 'FundPair',
  group: 'app-fund',
  title: 'Record comparison | Charity',
  preset: ['compare'],
} as const

export function FundPairView(props: FundPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
