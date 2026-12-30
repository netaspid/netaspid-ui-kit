import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderControl } from '../renderers'

/** Number crossing. Override the default label through props. */
export type PageJumperProps = ControlProps & LabelProps

const definition = {
  name: 'PageJumper',
  group: 'navigation',
  title: 'Number crossing',
  preset: ['pager', 'Page', []],
} as const

export function PageJumperView(props: PageJumperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
