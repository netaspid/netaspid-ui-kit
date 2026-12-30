import { createPattern } from './patterns/Pattern'
import { StorefrontView } from './patterns/views/Storefront'

export type { StorefrontProps } from './patterns/views/Storefront'

/** Showcase and basket. */
export const Storefront = createPattern(StorefrontView)
