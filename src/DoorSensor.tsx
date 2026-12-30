import { createPattern } from './patterns/Pattern'
import { DoorSensorView } from './patterns/views/DoorSensor'

export type { DoorSensorProps } from './patterns/views/DoorSensor'

/** Door sensor. */
export const DoorSensor = createPattern(DoorSensorView)
