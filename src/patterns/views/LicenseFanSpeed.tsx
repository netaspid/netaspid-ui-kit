import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Regulator / Subscriptions and licences. Supply a profile with three objects and three stages. */
export type LicenseFanSpeedProps = CompositionProps & NavigationProps

const definition = {
  name: 'LicenseFanSpeed',
  group: 'app-license',
  title: 'Regulator | Subscriptions and licences',
  preset: ['special4'],
} as const

export function LicenseFanSpeedView(props: LicenseFanSpeedProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
