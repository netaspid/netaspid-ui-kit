import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Share / Charity. Supply a profile with three objects and three stages. */
export type FundPercentInputProps = CompositionProps & NavigationProps

const definition = {
  name: 'FundPercentInput',
  group: 'app-fund',
  title: 'Share | Charity',
  preset: ['special1'],
} as const

export function FundPercentInputView(props: FundPercentInputProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
