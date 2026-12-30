import { createPattern } from './patterns/Pattern'
import { CompanyTreeView } from './patterns/views/CompanyTree'

export type { CompanyTreeProps } from './patterns/views/CompanyTree'

/** Client structure. */
export const CompanyTree = createPattern(CompanyTreeView)
