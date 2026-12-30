import { createPattern } from './patterns/Pattern'
import { GarageValueFieldView } from './patterns/views/GarageValueField'

export type { GarageValueFieldProps } from './patterns/views/GarageValueField'

/** Baseline deviation / Autoservice. */
export const GarageValueField = createPattern(GarageValueFieldView)
