import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Anchor references. Override the default label and options through props. */
export type AnchorLinksProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'AnchorLinks',
  group: 'navigation',
  title: 'Anchor references',
  preset: ['trail', 'Navigation', ['Review', 'Details', 'References']],
} as const

export function AnchorLinksView(props: AnchorLinksProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
