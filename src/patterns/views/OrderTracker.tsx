import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Order path. */
export type OrderTrackerProps = ActionProps

const definition = {
  name: 'OrderTracker',
  group: 'shop',
  title: 'Order path',
}

export function OrderTrackerView(props: OrderTrackerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
