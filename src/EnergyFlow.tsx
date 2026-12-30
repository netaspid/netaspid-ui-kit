import { createPattern } from './patterns/Pattern'
import { EnergyFlowView } from './patterns/views/EnergyFlow'

export type { EnergyFlowProps } from './patterns/views/EnergyFlow'

/** Energy flows. */
export const EnergyFlow = createPattern(EnergyFlowView)
