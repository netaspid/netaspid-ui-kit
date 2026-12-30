import { createPattern } from './patterns/Pattern'
import { MealReportView } from './patterns/views/MealReport'

export type { MealReportProps } from './patterns/views/MealReport'

/** Export report / Delivery of food. */
export const MealReport = createPattern(MealReportView)
