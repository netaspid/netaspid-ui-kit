import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Banking. Supply a profile with three objects and three stages. */
export type AccountSelectionTotalProps = CompositionProps

const definition = {
  name: 'AccountSelectionTotal',
  group: 'app-account',
  title: 'Selection total | Banking',
  preset: ['sum'],
} as const

export function AccountSelectionTotalView(props: AccountSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
