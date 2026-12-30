import { createPattern } from './patterns/Pattern'
import { ThermostatView } from './patterns/views/Thermostat'

export type { ThermostatProps } from './patterns/views/Thermostat'

/** Thermostat. */
export const Thermostat = createPattern(ThermostatView)
