import { PatternHost } from '../Pattern'
import type { WidgetProps } from '../contracts'
import { renderSection } from '../renderers'

/** Position of curtains. */
export type BlindControlProps = WidgetProps

const definition = {
  name: 'BlindControl',
  group: 'home',
  title: 'Position of curtains',
}

export function BlindControlView(props: BlindControlProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
