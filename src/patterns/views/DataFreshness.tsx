import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Data freshness. */
export type DataFreshnessProps = ActionProps

const definition = {
  name: 'DataFreshness',
  group: 'monitoring',
  title: 'Data freshness',
}

export function DataFreshnessView(props: DataFreshnessProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
