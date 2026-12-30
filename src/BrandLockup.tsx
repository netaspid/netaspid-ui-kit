import { createPattern } from './patterns/Pattern'
import { BrandLockupView } from './patterns/views/BrandLockup'

export type { BrandLockupProps } from './patterns/views/BrandLockup'

/** Product mark. */
export const BrandLockup = createPattern(BrandLockupView)
