import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Courier delivery. Supply a profile with three objects and three stages. */
export type CourierRuleProps = CompositionProps

const definition = {
  name: 'CourierRule',
  group: 'app-courier',
  title: 'Selection rule | Courier delivery',
  preset: ['filter'],
} as const

export function CourierRuleView(props: CourierRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
