import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudRuleProps = CompositionProps

const definition = {
  name: 'CloudRule',
  group: 'app-cloud',
  title: 'Selection rule | Cloud resources',
  preset: ['filter'],
} as const

export function CloudRuleView(props: CloudRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
