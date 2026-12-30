import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Completeness check / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardChecklistProps = CompositionProps

const definition = {
  name: 'OnboardChecklist',
  group: 'app-onboard',
  title: 'Completeness check | Staff adaptation',
  preset: ['quality'],
} as const

export function OnboardChecklistView(props: OnboardChecklistProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
