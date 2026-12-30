import { createPattern } from './patterns/Pattern'
import { CourierIdentityView } from './patterns/views/CourierIdentity'

export type { CourierIdentityProps } from './patterns/views/CourierIdentity'

/** Item details / Courier delivery. */
export const CourierIdentity = createPattern(CourierIdentityView)
