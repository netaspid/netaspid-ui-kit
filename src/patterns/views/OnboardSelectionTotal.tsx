import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Selection total / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardSelectionTotalProps = CompositionProps

const definition = {
  name: 'OnboardSelectionTotal',
  group: 'app-onboard',
  title: 'Selection total | Staff adaptation',
  preset: ['sum'],
} as const

export function OnboardSelectionTotalView(props: OnboardSelectionTotalProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
