import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Error budget. */
export type SloBudgetProps = ActionProps

const definition = {
  name: 'SloBudget',
  group: 'monitoring',
  title: 'Error budget',
}

export function SloBudgetView(props: SloBudgetProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
