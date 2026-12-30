import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Assignee selection / Banking. Supply a profile with three objects and three stages. */
export type AccountOwnerProps = CompositionProps

const definition = {
  name: 'AccountOwner',
  group: 'app-account',
  title: 'Assignee selection | Banking',
  preset: ['assign'],
} as const

export function AccountOwnerView(props: AccountOwnerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
