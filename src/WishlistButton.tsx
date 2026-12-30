import { createPattern } from './patterns/Pattern'
import { WishlistButtonView } from './patterns/views/WishlistButton'

export type { WishlistButtonProps } from './patterns/views/WishlistButton'

/** Chosen. */
export const WishlistButton = createPattern(WishlistButtonView)
