import { createPattern } from './patterns/Pattern'
import { WorkshopValueFieldView } from './patterns/views/WorkshopValueField'

export type { WorkshopValueFieldProps } from './patterns/views/WorkshopValueField'

/** Baseline deviation / Production. */
export const WorkshopValueField = createPattern(WorkshopValueFieldView)
