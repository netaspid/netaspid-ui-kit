import { createPattern } from './patterns/Pattern'
import { FleetPriorityPickerView } from './patterns/views/FleetPriorityPicker'

export type { FleetPriorityPickerProps } from './patterns/views/FleetPriorityPicker'

/** Urgentness / Fleet management. */
export const FleetPriorityPicker = createPattern(FleetPriorityPickerView)
