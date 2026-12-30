import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Signal queue. */
export type AlertInboxProps = ActionProps

const definition = {
  name: 'AlertInbox',
  group: 'monitoring',
  title: 'Signal queue',
}

export function AlertInboxView(props: AlertInboxProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
