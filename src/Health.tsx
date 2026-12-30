import { createPattern } from './patterns/Pattern'
import { HealthView } from './patterns/views/Health'

export type { HealthProps } from './patterns/views/Health'

/** Status of system. */
export const Health = createPattern(HealthView)
