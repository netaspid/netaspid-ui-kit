import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Item details / Banking. Supply a profile with three objects and three stages. */
export type AccountIdentityProps = CompositionProps

const definition = {
  name: 'AccountIdentity',
  group: 'app-account',
  title: 'Item details | Banking',
  preset: ['identity'],
} as const

export function AccountIdentityView(props: AccountIdentityProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
