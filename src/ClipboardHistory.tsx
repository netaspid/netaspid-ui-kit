import { createPattern } from './patterns/Pattern'
import { ClipboardHistoryView } from './patterns/views/ClipboardHistory'

export type { ClipboardHistoryProps } from './patterns/views/ClipboardHistory'

/** Buffer history. */
export const ClipboardHistory = createPattern(ClipboardHistoryView)
