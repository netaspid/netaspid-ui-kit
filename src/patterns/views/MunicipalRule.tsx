import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalRuleProps = CompositionProps

const definition = {
  name: 'MunicipalRule',
  group: 'app-municipal',
  title: 'Selection rule | Urban services',
  preset: ['filter'],
} as const

export function MunicipalRuleView(props: MunicipalRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
