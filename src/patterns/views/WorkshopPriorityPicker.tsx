import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Priority / Production. Supply a profile with three objects and three stages. */
export type WorkshopPriorityPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'WorkshopPriorityPicker',
  group: 'app-workshop',
  title: 'Priority | Production',
  preset: ['special3'],
} as const

export function WorkshopPriorityPickerView(props: WorkshopPriorityPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
