import { createPattern } from './patterns/Pattern'
import { SupplyValueFieldView } from './patterns/views/SupplyValueField'

export type { SupplyValueFieldProps } from './patterns/views/SupplyValueField'

/** Baseline deviation / Procurement. */
export const SupplyValueField = createPattern(SupplyValueFieldView)
