import { createPattern } from './patterns/Pattern'
import { SolarStatusActionView } from './patterns/views/SolarStatusAction'

export type { SolarStatusActionProps } from './patterns/views/SolarStatusAction'

/** Status action / Solar power. */
export const SolarStatusAction = createPattern(SolarStatusActionView)
