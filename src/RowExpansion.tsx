import { createPattern } from './patterns/Pattern'
import { RowExpansionView } from './patterns/views/RowExpansion'

export type { RowExpansionProps } from './patterns/views/RowExpansion'

/** Enclosed entry. */
export const RowExpansion = createPattern(RowExpansionView)
