import { createPattern } from './patterns/Pattern'
import { DevPairView } from './patterns/views/DevPair'

export type { DevPairProps } from './patterns/views/DevPair'

/** Record comparison / Development of software. */
export const DevPair = createPattern(DevPairView)
