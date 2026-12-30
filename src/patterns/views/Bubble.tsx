import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderChart } from '../renderers'

/** Bubble chart. */
export type BubbleProps = ActionProps

const definition = {
  name: 'Bubble',
  group: 'charts',
  title: 'Bubble chart',
}

export function BubbleView(props: BubbleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
