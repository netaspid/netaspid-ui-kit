import { createPattern } from './patterns/Pattern'
import { AirQualityView } from './patterns/views/AirQuality'

export type { AirQualityProps } from './patterns/views/AirQuality'

/** Air quality. */
export const AirQuality = createPattern(AirQualityView)
