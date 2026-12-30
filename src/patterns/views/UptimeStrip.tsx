import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Availability by day. */
export type UptimeStripProps = ActionProps

const definition = {
  name: 'UptimeStrip',
  group: 'monitoring',
  title: 'Availability by day',
}

export function UptimeStripView(props: UptimeStripProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
