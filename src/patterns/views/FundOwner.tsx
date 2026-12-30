import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Charity. Supply a profile with three objects and three stages. */
export type FundOwnerProps = CompositionProps

const definition = {
  name: 'FundOwner',
  group: 'app-fund',
  title: 'Assignee selection | Charity',
  preset: ['assign'],
} as const

export function FundOwnerView(props: FundOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
