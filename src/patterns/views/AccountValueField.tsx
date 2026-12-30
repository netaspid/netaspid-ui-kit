import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Banking. Supply a profile with three objects and three stages. */
export type AccountValueFieldProps = CompositionProps

const definition = {
  name: 'AccountValueField',
  group: 'app-account',
  title: 'Baseline deviation | Banking',
  preset: ['unit'],
} as const

export function AccountValueFieldView(props: AccountValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
