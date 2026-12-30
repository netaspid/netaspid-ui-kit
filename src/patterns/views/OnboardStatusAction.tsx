import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardStatusActionProps = CompositionProps

const definition = {
  name: 'OnboardStatusAction',
  group: 'app-onboard',
  title: 'Status action | Staff adaptation',
  preset: ['action'],
} as const

export function OnboardStatusActionView(props: OnboardStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
