import { createPattern } from './patterns/Pattern'
import { ForecastFanView } from './patterns/views/ForecastFan'

export type { ForecastFanProps } from './patterns/views/ForecastFan'

/** Prediction fan. */
export const ForecastFan = createPattern(ForecastFanView)
