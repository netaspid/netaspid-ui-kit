import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Quick links. Override the default label and options through props. */
export type QuickLinksProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'QuickLinks',
  group: 'navigation',
  title: 'Quick links',
  preset: ['tiles', 'Chosen', ['star', 'calendar', 'folder', 'chart-area']],
} as const

export function QuickLinksView(props: QuickLinksProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
