import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Transition matrix / Banking. Supply a profile with three objects and three stages. */
export type AccountStageMapProps = CompositionProps

const definition = {
  name: 'AccountStageMap',
  group: 'app-account',
  title: 'Transition matrix | Banking',
  preset: ['matrix'],
} as const

export function AccountStageMapView(props: AccountStageMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
