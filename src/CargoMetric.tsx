import { createPattern } from './patterns/Pattern'
import { CargoMetricView } from './patterns/views/CargoMetric'

export type { CargoMetricProps } from './patterns/views/CargoMetric'

/** Period indicator / Transportation. */
export const CargoMetric = createPattern(CargoMetricView)
