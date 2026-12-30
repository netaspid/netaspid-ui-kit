import { createPattern } from './patterns/Pattern'
import { MealPriorityPickerView } from './patterns/views/MealPriorityPicker'

export type { MealPriorityPickerProps } from './patterns/views/MealPriorityPicker'

/** Urgentness / Delivery of food. */
export const MealPriorityPicker = createPattern(MealPriorityPickerView)
