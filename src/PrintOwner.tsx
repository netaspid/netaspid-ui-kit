import { createPattern } from './patterns/Pattern'
import { PrintOwnerView } from './patterns/views/PrintOwner'

export type { PrintOwnerProps } from './patterns/views/PrintOwner'

/** Assignee selection / Printing. */
export const PrintOwner = createPattern(PrintOwnerView)
