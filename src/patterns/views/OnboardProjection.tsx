import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Period forecast / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardProjectionProps = CompositionProps

const definition = {
  name: 'OnboardProjection',
  group: 'app-onboard',
  title: 'Period forecast | Staff adaptation',
  preset: ['forecast'],
} as const

export function OnboardProjectionView(props: OnboardProjectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
