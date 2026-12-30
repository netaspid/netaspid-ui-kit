import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Banking. Supply a profile with three objects and three stages. */
export type AccountShareProps = CompositionProps

const definition = {
  name: 'AccountShare',
  group: 'app-account',
  title: 'Metric breakdown | Banking',
  preset: ['split'],
} as const

export function AccountShareView(props: AccountShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
