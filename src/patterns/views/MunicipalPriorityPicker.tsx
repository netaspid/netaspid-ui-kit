import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Priority / Urban services. Supply a profile with three objects and three stages. */
export type MunicipalPriorityPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'MunicipalPriorityPicker',
  group: 'app-municipal',
  title: 'Priority | Urban services',
  preset: ['special3'],
} as const

export function MunicipalPriorityPickerView(props: MunicipalPriorityPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
