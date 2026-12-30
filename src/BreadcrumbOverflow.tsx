import { createPattern } from './patterns/Pattern'
import { BreadcrumbOverflowView } from './patterns/views/BreadcrumbOverflow'

export type { BreadcrumbOverflowProps } from './patterns/views/BreadcrumbOverflow'

/** The Curved Path. */
export const BreadcrumbOverflow = createPattern(BreadcrumbOverflowView)
