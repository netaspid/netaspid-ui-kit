import { createPattern } from './patterns/Pattern'
import { CourierOwnerView } from './patterns/views/CourierOwner'

export type { CourierOwnerProps } from './patterns/views/CourierOwner'

/** Assignee selection / Courier delivery. */
export const CourierOwner = createPattern(CourierOwnerView)
