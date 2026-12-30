import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Parking. Supply a profile with three objects and three stages. */
export type ParkingRuleProps = CompositionProps

const definition = {
  name: 'ParkingRule',
  group: 'app-parking',
  title: 'Selection rule | Parking',
  preset: ['filter'],
} as const

export function ParkingRuleView(props: ParkingRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
