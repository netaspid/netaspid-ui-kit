import { createPattern } from './patterns/Pattern'
import { FleetValueFieldView } from './patterns/views/FleetValueField'

export type { FleetValueFieldProps } from './patterns/views/FleetValueField'

/** Baseline deviation / Fleet management. */
export const FleetValueField = createPattern(FleetValueFieldView)
