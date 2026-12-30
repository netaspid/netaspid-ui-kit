import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Carousel points. Override the default label and options through props. */
export type DotPaginationProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'DotPagination',
  group: 'navigation',
  title: 'Carousel points',
  preset: ['history', 'Slide', ['1', '2', '3', '4']],
} as const

export function DotPaginationView(props: DotPaginationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
