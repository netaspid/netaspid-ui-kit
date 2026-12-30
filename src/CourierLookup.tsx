import { createPattern } from './patterns/Pattern'
import { CourierLookupView } from './patterns/views/CourierLookup'

export type { CourierLookupProps } from './patterns/views/CourierLookup'

/** Item lookup / Courier delivery. */
export const CourierLookup = createPattern(CourierLookupView)
