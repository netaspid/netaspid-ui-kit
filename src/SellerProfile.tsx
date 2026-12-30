import { createPattern } from './patterns/Pattern'
import { SellerProfileView } from './patterns/views/SellerProfile'

export type { SellerProfileProps } from './patterns/views/SellerProfile'

/** Shop representative. */
export const SellerProfile = createPattern(SellerProfileView)
