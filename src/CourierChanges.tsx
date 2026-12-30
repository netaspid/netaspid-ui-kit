import { createPattern } from './patterns/Pattern'
import { CourierChangesView } from './patterns/views/CourierChanges'

export type { CourierChangesProps } from './patterns/views/CourierChanges'

/** Change preview / Courier delivery. */
export const CourierChanges = createPattern(CourierChangesView)
