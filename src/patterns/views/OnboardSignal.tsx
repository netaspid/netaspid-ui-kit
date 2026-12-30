import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Analytics dashboard / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardSignalProps = CompositionProps

const definition = {
  name: 'OnboardSignal',
  group: 'app-onboard',
  title: 'Analytics dashboard | Staff adaptation',
  preset: ['trend'],
} as const

export function OnboardSignalView(props: OnboardSignalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
