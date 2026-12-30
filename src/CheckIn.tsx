import { createPattern } from './patterns/Pattern'
import { CheckInView } from './patterns/views/CheckIn'

export type { CheckInProps } from './patterns/views/CheckIn'

/** Confirmation of visit. */
export const CheckIn = createPattern(CheckInView)
