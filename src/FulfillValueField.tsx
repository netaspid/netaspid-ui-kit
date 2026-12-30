import { createPattern } from './patterns/Pattern'
import { FulfillValueFieldView } from './patterns/views/FulfillValueField'

export type { FulfillValueFieldProps } from './patterns/views/FulfillValueField'

/** Baseline deviation / Warehouse and equipment. */
export const FulfillValueField = createPattern(FulfillValueFieldView)
