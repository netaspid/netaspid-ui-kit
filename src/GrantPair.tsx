import { createPattern } from './patterns/Pattern'
import { GrantPairView } from './patterns/views/GrantPair'

export type { GrantPairProps } from './patterns/views/GrantPair'

/** Record comparison / Grants. */
export const GrantPair = createPattern(GrantPairView)
