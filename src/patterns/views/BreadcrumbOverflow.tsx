import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** The Curved Path. Override the default label and options through props. */
export type BreadcrumbOverflowProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'BreadcrumbOverflow',
  group: 'navigation',
  title: 'The Curved Path',
  preset: ['crumb', 'Disc', ['Team', 'Projects', 'Cases', 'Spring', 'April']],
} as const

export function BreadcrumbOverflowView(props: BreadcrumbOverflowProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
