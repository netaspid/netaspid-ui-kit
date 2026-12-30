import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Capacity breakdown / Banking. Supply a profile with three objects and three stages. */
export type AccountCapacitySegmentsProps = CompositionProps & NavigationProps

const definition = {
  name: 'AccountCapacitySegments',
  group: 'app-account',
  title: 'Capacity breakdown | Banking',
  preset: ['special3'],
} as const

export function AccountCapacitySegmentsView(props: AccountCapacitySegmentsProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
