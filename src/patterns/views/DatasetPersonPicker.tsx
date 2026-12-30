import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Expert / Data markup. Supply a profile with three objects and three stages. */
export type DatasetPersonPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'DatasetPersonPicker',
  group: 'app-dataset',
  title: 'Expert | Data markup',
  preset: ['special5'],
} as const

export function DatasetPersonPickerView(props: DatasetPersonPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
