import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Charity. Supply a profile with three objects and three stages. */
export type FundValueFieldProps = CompositionProps

const definition = {
  name: 'FundValueField',
  group: 'app-fund',
  title: 'Baseline deviation | Charity',
  preset: ['unit'],
} as const

export function FundValueFieldView(props: FundValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
