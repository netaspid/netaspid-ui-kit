import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Metric breakdown / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardShareProps = CompositionProps

const definition = {
  name: 'OnboardShare',
  group: 'app-onboard',
  title: 'Metric breakdown | Staff adaptation',
  preset: ['split'],
} as const

export function OnboardShareView(props: OnboardShareProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
