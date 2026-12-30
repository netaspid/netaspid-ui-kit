import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item lookup / Banking. Supply a profile with three objects and three stages. */
export type AccountLookupProps = CompositionProps

const definition = {
  name: 'AccountLookup',
  group: 'app-account',
  title: 'Item lookup | Banking',
  preset: ['finder'],
} as const

export function AccountLookupView(props: AccountLookupProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
