import { createPattern } from './patterns/Pattern'
import { SolarIdentityView } from './patterns/views/SolarIdentity'

export type { SolarIdentityProps } from './patterns/views/SolarIdentity'

/** Item details / Solar power. */
export const SolarIdentity = createPattern(SolarIdentityView)
