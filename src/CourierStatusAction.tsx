import { createPattern } from './patterns/Pattern'
import { CourierStatusActionView } from './patterns/views/CourierStatusAction'

export type { CourierStatusActionProps } from './patterns/views/CourierStatusAction'

/** Status action / Courier delivery. */
export const CourierStatusAction = createPattern(CourierStatusActionView)
