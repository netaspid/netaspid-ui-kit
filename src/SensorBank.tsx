import { createPattern } from './patterns/Pattern'
import { SensorBankView } from './patterns/views/SensorBank'

export type { SensorBankProps } from './patterns/views/SensorBank'

/** Sensor group. */
export const SensorBank = createPattern(SensorBankView)
