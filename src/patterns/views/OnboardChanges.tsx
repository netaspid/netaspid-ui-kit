import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Change preview / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardChangesProps = CompositionProps

const definition = {
  name: 'OnboardChanges',
  group: 'app-onboard',
  title: 'Change preview | Staff adaptation',
  preset: ['audit'],
} as const

export function OnboardChangesView(props: OnboardChangesProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
