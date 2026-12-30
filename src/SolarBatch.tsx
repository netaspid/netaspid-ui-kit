import { createPattern } from './patterns/Pattern'
import { SolarBatchView } from './patterns/views/SolarBatch'

export type { SolarBatchProps } from './patterns/views/SolarBatch'

/** Batch operation / Solar power. */
export const SolarBatch = createPattern(SolarBatchView)
