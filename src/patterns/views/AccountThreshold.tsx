import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Banking. Supply a profile with three objects and three stages. */
export type AccountThresholdProps = CompositionProps

const definition = {
  name: 'AccountThreshold',
  group: 'app-account',
  title: 'Threshold check | Banking',
  preset: ['limit'],
} as const

export function AccountThresholdView(props: AccountThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
