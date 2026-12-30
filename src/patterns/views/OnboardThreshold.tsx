import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Threshold check / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardThresholdProps = CompositionProps

const definition = {
  name: 'OnboardThreshold',
  group: 'app-onboard',
  title: 'Threshold check | Staff adaptation',
  preset: ['limit'],
} as const

export function OnboardThresholdView(props: OnboardThresholdProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
