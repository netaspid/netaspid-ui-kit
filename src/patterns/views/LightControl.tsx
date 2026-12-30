import { PatternHost } from '../Pattern'
import type { WidgetProps } from '../contracts'
import { renderSection } from '../renderers'

/** Brightness of light. */
export type LightControlProps = WidgetProps

const definition = {
  name: 'LightControl',
  group: 'home',
  title: 'Brightness of light',
}

export function LightControlView(props: LightControlProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
