import { createPattern } from './patterns/Pattern'
import { InlineEditView } from './patterns/views/InlineEdit'

export type { InlineEditProps } from './patterns/views/InlineEdit'

/** Cell editing. */
export const InlineEdit = createPattern(InlineEditView)
