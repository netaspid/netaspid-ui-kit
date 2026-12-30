import { createPattern } from './patterns/Pattern'
import { BoxPlotView } from './patterns/views/BoxPlot'

export type { BoxPlotProps } from './patterns/views/BoxPlot'

/** A box with a mustache. */
export const BoxPlot = createPattern(BoxPlotView)
