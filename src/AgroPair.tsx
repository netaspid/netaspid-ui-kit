import { createPattern } from './patterns/Pattern'
import { AgroPairView } from './patterns/views/AgroPair'

export type { AgroPairProps } from './patterns/views/AgroPair'

/** Record comparison / Greenhouses. */
export const AgroPair = createPattern(AgroPairView)
