import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Batch operation / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardBatchProps = CompositionProps

const definition = {
  name: 'OnboardBatch',
  group: 'app-onboard',
  title: 'Batch operation | Staff adaptation',
  preset: ['bulk'],
} as const

export function OnboardBatchView(props: OnboardBatchProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
