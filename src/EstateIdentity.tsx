import { createPattern } from './patterns/Pattern'
import { EstateIdentityView } from './patterns/views/EstateIdentity'

export type { EstateIdentityProps } from './patterns/views/EstateIdentity'

/** Item details / Real estate. */
export const EstateIdentity = createPattern(EstateIdentityView)
