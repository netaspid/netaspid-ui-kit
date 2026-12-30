import { createPattern } from './patterns/Pattern'
import { PowerRedundancyView } from './patterns/views/PowerRedundancy'

export type { PowerRedundancyProps } from './patterns/views/PowerRedundancy'

/** Power reserve. */
export const PowerRedundancy = createPattern(PowerRedundancyView)
