import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Record comparison / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardPairProps = CompositionProps

const definition = {
  name: 'OnboardPair',
  group: 'app-onboard',
  title: 'Record comparison | Staff adaptation',
  preset: ['compare'],
} as const

export function OnboardPairView(props: OnboardPairProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
