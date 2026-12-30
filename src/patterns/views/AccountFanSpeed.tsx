import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Regulator / Banking. Supply a profile with three objects and three stages. */
export type AccountFanSpeedProps = CompositionProps & NavigationProps

const definition = {
  name: 'AccountFanSpeed',
  group: 'app-account',
  title: 'Regulator | Banking',
  preset: ['special4'],
} as const

export function AccountFanSpeedView(props: AccountFanSpeedProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
