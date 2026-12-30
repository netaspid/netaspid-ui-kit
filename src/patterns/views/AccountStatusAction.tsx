import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Banking. Supply a profile with three objects and three stages. */
export type AccountStatusActionProps = CompositionProps

const definition = {
  name: 'AccountStatusAction',
  group: 'app-account',
  title: 'Status action | Banking',
  preset: ['action'],
} as const

export function AccountStatusActionView(props: AccountStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
