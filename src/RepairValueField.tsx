import { createPattern } from './patterns/Pattern'
import { RepairValueFieldView } from './patterns/views/RepairValueField'

export type { RepairValueFieldProps } from './patterns/views/RepairValueField'

/** Baseline deviation / Repair of machinery. */
export const RepairValueField = createPattern(RepairValueFieldView)
