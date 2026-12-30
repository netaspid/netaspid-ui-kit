import { createPattern } from './patterns/Pattern'
import { BundleBuilderView } from './patterns/views/BundleBuilder'

export type { BundleBuilderProps } from './patterns/views/BundleBuilder'

/** Set. */
export const BundleBuilder = createPattern(BundleBuilderView)
