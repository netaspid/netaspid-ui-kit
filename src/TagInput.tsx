import { createPattern } from './patterns/Pattern'
import { TagInputView } from './patterns/views/TagInput'

export type { TagInputProps } from './patterns/views/TagInput'

/** Labeling. */
export const TagInput = createPattern(TagInputView)
