import { createPattern } from './patterns/Pattern'
import { SalonValueFieldView } from './patterns/views/SalonValueField'

export type { SalonValueFieldProps } from './patterns/views/SalonValueField'

/** Baseline deviation / Salons and services. */
export const SalonValueField = createPattern(SalonValueFieldView)
