import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Reloading. Override the default label and options through props. */
export type LoadMoreProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'LoadMore',
  group: 'navigation',
  title: 'Reloading',
  preset: ['feed', 'Recent material', ['Announcements', 'Updates', 'Events', 'Reviews', 'Cases']],
} as const

export function LoadMoreView(props: LoadMoreProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
