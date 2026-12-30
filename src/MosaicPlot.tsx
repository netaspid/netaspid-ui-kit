import { createPattern } from './patterns/Pattern'
import { MosaicPlotView } from './patterns/views/MosaicPlot'

export type { MosaicPlotProps } from './patterns/views/MosaicPlot'

/** Plaza mosaics. */
export const MosaicPlot = createPattern(MosaicPlotView)
