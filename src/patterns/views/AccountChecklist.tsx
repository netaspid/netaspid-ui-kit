import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Banking. Supply a profile with three objects and three stages. */
export type AccountChecklistProps = CompositionProps

const definition = {
  name: 'AccountChecklist',
  group: 'app-account',
  title: 'Completeness check | Banking',
  preset: ['quality'],
} as const

export function AccountChecklistView(props: AccountChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
