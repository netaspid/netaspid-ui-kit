import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Banking. Supply a profile with three objects and three stages. */
export type AccountProjectionProps = CompositionProps

const definition = {
  name: 'AccountProjection',
  group: 'app-account',
  title: 'Period forecast | Banking',
  preset: ['forecast'],
} as const

export function AccountProjectionView(props: AccountProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
