import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Notification centre. */
export type NotificationCenterProps = ActionProps

const definition = {
  name: 'NotificationCenter',
  group: 'os',
  title: 'Notification centre',
}

export function NotificationCenterView(props: NotificationCenterProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
