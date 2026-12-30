import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderPanel } from '../renderers'

/** Panel designer. */
export type DashboardGridProps = ActionProps

const definition = {
  name: 'DashboardGrid',
  group: 'advanced',
  title: 'Panel designer',
}

export function DashboardGridView(props: DashboardGridProps) {
  return <PatternHost definition={definition} inputs={props} render={renderPanel} />
}
