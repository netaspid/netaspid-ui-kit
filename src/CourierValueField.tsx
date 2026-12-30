import { createPattern } from './patterns/Pattern'
import { CourierValueFieldView } from './patterns/views/CourierValueField'

export type { CourierValueFieldProps } from './patterns/views/CourierValueField'

/** Baseline deviation / Courier delivery. */
export const CourierValueField = createPattern(CourierValueFieldView)
