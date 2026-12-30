import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Charity. Supply a profile with three objects and three stages. */
export type FundShareProps = CompositionProps

const definition = {
  name: 'FundShare',
  group: 'app-fund',
  title: 'Metric breakdown | Charity',
  preset: ['split'],
} as const

export function FundShareView(props: FundShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
