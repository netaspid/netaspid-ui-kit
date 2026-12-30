import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Payment period. */
export type BillingCycleProps = ActionProps

const definition = {
  name: 'BillingCycle',
  group: 'landing',
  title: 'Payment period',
}

export function BillingCycleView(props: BillingCycleProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
