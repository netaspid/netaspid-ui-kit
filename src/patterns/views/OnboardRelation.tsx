import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Related item / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardRelationProps = CompositionProps

const definition = {
  name: 'OnboardRelation',
  group: 'app-onboard',
  title: 'Related item | Staff adaptation',
  preset: ['relation'],
} as const

export function OnboardRelationView(props: OnboardRelationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
