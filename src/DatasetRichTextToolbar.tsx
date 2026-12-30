import { createPattern } from './patterns/Pattern'
import { DatasetRichTextToolbarView } from './patterns/views/DatasetRichTextToolbar'

export type { DatasetRichTextToolbarProps } from './patterns/views/DatasetRichTextToolbar'

/** Note / Data markup. */
export const DatasetRichTextToolbar = createPattern(DatasetRichTextToolbarView)
