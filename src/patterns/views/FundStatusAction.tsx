import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Charity. Supply a profile with three objects and three stages. */
export type FundStatusActionProps = CompositionProps

const definition = {
  name: 'FundStatusAction',
  group: 'app-fund',
  title: 'Status action | Charity',
  preset: ['action'],
} as const

export function FundStatusActionView(props: FundStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
