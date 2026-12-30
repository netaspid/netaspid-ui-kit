import { createPattern } from './patterns/Pattern'
import { SalonStatusActionView } from './patterns/views/SalonStatusAction'

export type { SalonStatusActionProps } from './patterns/views/SalonStatusAction'

/** Status action / Salons and services. */
export const SalonStatusAction = createPattern(SalonStatusActionView)
