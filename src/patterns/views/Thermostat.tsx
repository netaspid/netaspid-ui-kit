import { PatternHost } from '../Pattern'
import type { WidgetProps } from '../contracts'
import { renderSection } from '../renderers'

/** Thermostat. */
export type ThermostatProps = WidgetProps

const definition = {
  name: 'Thermostat',
  group: 'home',
  title: 'Thermostat',
}

export function ThermostatView(props: ThermostatProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
