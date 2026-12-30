import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Climate sensors. */
export type ClimateSensorProps = ActionProps

const definition = {
  name: 'ClimateSensor',
  group: 'home',
  title: 'Climate sensors',
}

export function ClimateSensorView(props: ClimateSensorProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
