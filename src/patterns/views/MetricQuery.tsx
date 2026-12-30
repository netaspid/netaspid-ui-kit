import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Requesting metrics. */
export type MetricQueryProps = ActionProps

const definition = {
  name: 'MetricQuery',
  group: 'monitoring',
  title: 'Requesting metrics',
}

export function MetricQueryView(props: MetricQueryProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
