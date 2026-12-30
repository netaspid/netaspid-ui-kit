import { createPattern } from './patterns/Pattern'
import { ReturnsIdentityView } from './patterns/views/ReturnsIdentity'

export type { ReturnsIdentityProps } from './patterns/views/ReturnsIdentity'

/** Item details / Reverse logistics. */
export const ReturnsIdentity = createPattern(ReturnsIdentityView)
