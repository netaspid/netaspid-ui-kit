import { createPattern } from './patterns/Pattern'
import { SolarOwnerView } from './patterns/views/SolarOwner'

export type { SolarOwnerProps } from './patterns/views/SolarOwner'

/** Assignee selection / Solar power. */
export const SolarOwner = createPattern(SolarOwnerView)
