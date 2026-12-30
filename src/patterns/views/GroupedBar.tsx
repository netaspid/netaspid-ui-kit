import { PatternHost } from '../Pattern'
import type { ActionProps, SeriesProps } from '../contracts'
import { renderChart } from '../renderers'

/** Column groups. Pass read and write samples with matching lengths. */
export type GroupedBarProps = ActionProps & SeriesProps

const definition = {
  name: 'GroupedBar',
  group: 'charts',
  title: 'Column groups',
}

export function GroupedBarView(props: GroupedBarProps) {
  return <PatternHost definition={definition} inputs={props} render={renderChart} />
}
