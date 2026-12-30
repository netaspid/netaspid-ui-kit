import { createPattern } from './patterns/Pattern'
import { WaterStatusActionView } from './patterns/views/WaterStatusAction'

export type { WaterStatusActionProps } from './patterns/views/WaterStatusAction'

/** Status action / Water supply. */
export const WaterStatusAction = createPattern(WaterStatusActionView)
