import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Banking. Supply a profile with three objects and three stages. */
export type AccountPairProps = CompositionProps

const definition = {
  name: 'AccountPair',
  group: 'app-account',
  title: 'Record comparison | Banking',
  preset: ['compare'],
} as const

export function AccountPairView(props: AccountPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
