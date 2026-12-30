import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Hotels. Supply a profile with three objects and three stages. */
export type HotelRuleProps = CompositionProps

const definition = {
  name: 'HotelRule',
  group: 'app-hotel',
  title: 'Selection rule | Hotels',
  preset: ['filter'],
} as const

export function HotelRuleView(props: HotelRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
