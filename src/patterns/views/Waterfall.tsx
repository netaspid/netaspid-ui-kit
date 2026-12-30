import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderChart } from '../renderers'

/** Cascade diagram. */
export type WaterfallProps = ActionProps

const definition = {
  name: 'Waterfall',
  group: 'charts',
  title: 'Cascade diagram',
}

export function WaterfallView(props: WaterfallProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
