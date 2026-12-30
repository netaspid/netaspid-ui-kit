import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderChart } from '../renderers'

/** A circular diagram. */
export type PieProps = ActionProps

const definition = {
  name: 'Pie',
  group: 'charts',
  title: 'A circular diagram',
}

export function PieView(props: PieProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
