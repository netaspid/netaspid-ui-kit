import { createPattern } from './patterns/Pattern'
import { WaterShareView } from './patterns/views/WaterShare'

export type { WaterShareProps } from './patterns/views/WaterShare'

/** Metric breakdown / Water supply. */
export const WaterShare = createPattern(WaterShareView)
