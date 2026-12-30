import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Regulator / Charity. Supply a profile with three objects and three stages. */
export type FundFanSpeedProps = CompositionProps & NavigationProps

const definition = {
  name: 'FundFanSpeed',
  group: 'app-fund',
  title: 'Regulator | Charity',
  preset: ['special4'],
} as const

export function FundFanSpeedView(props: FundFanSpeedProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
