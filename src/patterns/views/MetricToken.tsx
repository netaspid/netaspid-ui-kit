import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderCard } from '../renderers'

/** Indicator card. */
export type MetricTokenProps = ActionProps

const definition = {
  name: 'MetricToken',
  group: 'patterns',
  title: 'Indicator card',
}

export function MetricTokenView(props: MetricTokenProps) {
  return <PatternHost definition={definition} inputs={props} render={renderCard} />
}
