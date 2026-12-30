import { createPattern } from './patterns/Pattern'
import { ExpenseRichTextToolbarView } from './patterns/views/ExpenseRichTextToolbar'

export type { ExpenseRichTextToolbarProps } from './patterns/views/ExpenseRichTextToolbar'

/** Note / Advance reports. */
export const ExpenseRichTextToolbar = createPattern(ExpenseRichTextToolbarView)
