import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Production. Supply a profile with three objects and three stages. */
export type WorkshopRuleProps = CompositionProps

const definition = {
  name: 'WorkshopRule',
  group: 'app-workshop',
  title: 'Selection rule | Production',
  preset: ['filter'],
} as const

export function WorkshopRuleView(props: WorkshopRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
