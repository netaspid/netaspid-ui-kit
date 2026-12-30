import { createPattern } from './patterns/Pattern'
import { CyclePlotView } from './patterns/views/CyclePlot'

export type { CyclePlotProps } from './patterns/views/CyclePlot'

/** Seasonality. */
export const CyclePlot = createPattern(CyclePlotView)
