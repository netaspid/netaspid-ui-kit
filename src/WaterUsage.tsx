import { createPattern } from './patterns/Pattern'
import { WaterUsageView } from './patterns/views/WaterUsage'

export type { WaterUsageProps } from './patterns/views/WaterUsage'

/** Water consumption. */
export const WaterUsage = createPattern(WaterUsageView)
