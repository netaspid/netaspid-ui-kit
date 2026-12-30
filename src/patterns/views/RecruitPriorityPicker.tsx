import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Priority / Staff selection. Supply a profile with three objects and three stages. */
export type RecruitPriorityPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'RecruitPriorityPicker',
  group: 'app-recruit',
  title: 'Priority | Staff selection',
  preset: ['special3'],
} as const

export function RecruitPriorityPickerView(props: RecruitPriorityPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
