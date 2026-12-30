import { createPattern } from './patterns/Pattern'
import { SalonSignalView } from './patterns/views/SalonSignal'

export type { SalonSignalProps } from './patterns/views/SalonSignal'

/** Analytics dashboard / Salons and services. */
export const SalonSignal = createPattern(SalonSignalView)
