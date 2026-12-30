import { createPattern } from './patterns/Pattern'
import { HeatmapView } from './patterns/views/Heatmap'

export type { HeatmapProps } from './patterns/views/Heatmap'

/** Heat map. */
export const Heatmap = createPattern(HeatmapView)
