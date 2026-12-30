import { createPattern } from './patterns/Pattern'
import { TimeSeriesView } from './patterns/views/TimeSeries'

export type { TimeSeriesProps } from './patterns/views/TimeSeries'

/** Time series. */
export const TimeSeries = createPattern(TimeSeriesView)
