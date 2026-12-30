import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Charity. Supply a profile with three objects and three stages. */
export type FundChangesProps = CompositionProps

const definition = {
  name: 'FundChanges',
  group: 'app-fund',
  title: 'Change preview | Charity',
  preset: ['audit'],
} as const

export function FundChangesView(props: FundChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
