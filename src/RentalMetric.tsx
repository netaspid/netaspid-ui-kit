import { createPattern } from './patterns/Pattern'
import { RentalMetricView } from './patterns/views/RentalMetric'

export type { RentalMetricProps } from './patterns/views/RentalMetric'

/** Period indicator / Rental of equipment. */
export const RentalMetric = createPattern(RentalMetricView)
