import { createPattern } from './patterns/Pattern'
import { ViolinPlotView } from './patterns/views/ViolinPlot'

export type { ViolinPlotProps } from './patterns/views/ViolinPlot'

/** Violin chart. */
export const ViolinPlot = createPattern(ViolinPlotView)
