import { createPattern } from './patterns/Pattern'
import { MunicipalThresholdView } from './patterns/views/MunicipalThreshold'

export type { MunicipalThresholdProps } from './patterns/views/MunicipalThreshold'

/** Threshold check / Urban services. */
export const MunicipalThreshold = createPattern(MunicipalThresholdView)
