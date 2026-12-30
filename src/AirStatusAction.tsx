import { createPattern } from './patterns/Pattern'
import { AirStatusActionView } from './patterns/views/AirStatusAction'

export type { AirStatusActionProps } from './patterns/views/AirStatusAction'

/** Status action / Air quality. */
export const AirStatusAction = createPattern(AirStatusActionView)
