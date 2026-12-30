import { createPattern } from './patterns/Pattern'
import { ClimateSensorView } from './patterns/views/ClimateSensor'

export type { ClimateSensorProps } from './patterns/views/ClimateSensor'

/** Climate sensors. */
export const ClimateSensor = createPattern(ClimateSensorView)
