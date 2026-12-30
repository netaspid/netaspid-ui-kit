import { createPattern } from './patterns/Pattern'
import { BreadcrumbsView } from './patterns/views/Breadcrumbs'

export type { BreadcrumbsProps } from './patterns/views/Breadcrumbs'

/** Navigation chain. */
export const Breadcrumbs = createPattern(BreadcrumbsView)
