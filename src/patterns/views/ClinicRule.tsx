import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection rule / Enrollment in the clinic. Supply a profile with three objects and three stages. */
export type ClinicRuleProps = CompositionProps

const definition = {
  name: 'ClinicRule',
  group: 'app-clinic',
  title: 'Selection rule | Enrollment in the clinic',
  preset: ['filter'],
} as const

export function ClinicRuleView(props: ClinicRuleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
