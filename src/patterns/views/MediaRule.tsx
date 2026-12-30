import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Media planning. Supply a profile with three objects and three stages. */
export type MediaRuleProps = CompositionProps

const definition = {
  name: 'MediaRule',
  group: 'app-media',
  title: 'Selection rule | Media planning',
  preset: ['filter'],
} as const

export function MediaRuleView(props: MediaRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
