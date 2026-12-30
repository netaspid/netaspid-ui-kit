import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Sorting of extradition. Override the default label and options through props. */
export type CatalogSortProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'CatalogSort',
  group: 'shop',
  title: 'Sorting of extradition',
  preset: ['select', 'All right', ['Ranked', 'It’s cheaper first', 'Novelty']],
} as const

export function CatalogSortView(props: CatalogSortProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
