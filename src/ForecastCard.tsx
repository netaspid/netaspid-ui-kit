import { createPattern } from './patterns/Pattern'
import { ForecastCardView } from './patterns/views/ForecastCard'

export type { ForecastCardProps } from './patterns/views/ForecastCard'

/** Sales forecast. */
export const ForecastCard = createPattern(ForecastCardView)
