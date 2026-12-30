import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Charity. Supply a profile with three objects and three stages. */
export type FundProjectionProps = CompositionProps

const definition = {
  name: 'FundProjection',
  group: 'app-fund',
  title: 'Period forecast | Charity',
  preset: ['forecast'],
} as const

export function FundProjectionView(props: FundProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
