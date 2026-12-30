import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Review / Data markup. Supply a profile with three objects and three stages. */
export type DatasetTriStateCheckboxProps = CompositionProps & NavigationProps

const definition = {
  name: 'DatasetTriStateCheckbox',
  group: 'app-dataset',
  title: 'Review | Data markup',
  preset: ['special1'],
} as const

export function DatasetTriStateCheckboxView(props: DatasetTriStateCheckboxProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
