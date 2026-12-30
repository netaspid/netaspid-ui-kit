import { createPattern } from './patterns/Pattern'
import { EnergyMeterView } from './patterns/views/EnergyMeter'

export type { EnergyMeterProps } from './patterns/views/EnergyMeter'

/** Energy consumption. */
export const EnergyMeter = createPattern(EnergyMeterView)
