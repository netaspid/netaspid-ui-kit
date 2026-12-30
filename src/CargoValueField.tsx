import { createPattern } from './patterns/Pattern'
import { CargoValueFieldView } from './patterns/views/CargoValueField'

export type { CargoValueFieldProps } from './patterns/views/CargoValueField'

/** Baseline deviation / Transportation. */
export const CargoValueField = createPattern(CargoValueFieldView)
