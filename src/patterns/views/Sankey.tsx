import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderChart } from '../renderers'

/** Flow chart. */
export type SankeyProps = ActionProps

const definition = {
  name: 'Sankey',
  group: 'charts',
  title: 'Flow chart',
}

export function SankeyView(props: SankeyProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
