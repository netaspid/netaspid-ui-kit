import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Outcome of order. */
export type OrderSummaryProps = ActionProps

const definition = {
  name: 'OrderSummary',
  group: 'shop',
  title: 'Outcome of order',
}

export function OrderSummaryView(props: OrderSummaryProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
