import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Banking. Supply a profile with three objects and three stages. */
export type AccountChangesProps = CompositionProps

const definition = {
  name: 'AccountChanges',
  group: 'app-account',
  title: 'Change preview | Banking',
  preset: ['audit'],
} as const

export function AccountChangesView(props: AccountChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
