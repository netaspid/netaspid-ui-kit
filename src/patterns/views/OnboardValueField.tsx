import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardValueFieldProps = CompositionProps

const definition = {
  name: 'OnboardValueField',
  group: 'app-onboard',
  title: 'Baseline deviation | Staff adaptation',
  preset: ['unit'],
} as const

export function OnboardValueFieldView(props: OnboardValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
