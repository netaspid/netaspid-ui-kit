import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Method of obtaining. */
export type DeliveryChoiceProps = ActionProps

const definition = {
  name: 'DeliveryChoice',
  group: 'shop',
  title: 'Method of obtaining',
}

export function DeliveryChoiceView(props: DeliveryChoiceProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
