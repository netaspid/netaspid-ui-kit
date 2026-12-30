import { createPattern } from './patterns/Pattern'
import { StudioIdentityView } from './patterns/views/StudioIdentity'

export type { StudioIdentityProps } from './patterns/views/StudioIdentity'

/** Item details / Photo studios. */
export const StudioIdentity = createPattern(StudioIdentityView)
