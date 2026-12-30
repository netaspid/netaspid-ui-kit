import { createPattern } from './patterns/Pattern'
import { MealValueFieldView } from './patterns/views/MealValueField'

export type { MealValueFieldProps } from './patterns/views/MealValueField'

/** Baseline deviation / Delivery of food. */
export const MealValueField = createPattern(MealValueFieldView)
