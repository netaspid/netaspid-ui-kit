import { createPattern } from './patterns/Pattern'
import { FleetIdentityView } from './patterns/views/FleetIdentity'

export type { FleetIdentityProps } from './patterns/views/FleetIdentity'

/** Item details / Fleet management. */
export const FleetIdentity = createPattern(FleetIdentityView)
