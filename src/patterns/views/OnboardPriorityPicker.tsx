import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Priority / Staff adaptation. Supply a profile with three objects and three stages. */
export type OnboardPriorityPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'OnboardPriorityPicker',
  group: 'app-onboard',
  title: 'Priority | Staff adaptation',
  preset: ['special3'],
} as const

export function OnboardPriorityPickerView(props: OnboardPriorityPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
