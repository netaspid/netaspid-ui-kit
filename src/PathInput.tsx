import { createPattern } from './patterns/Pattern'
import { PathInputView } from './patterns/views/PathInput'

export type { PathInputProps } from './patterns/views/PathInput'

/** Path and root catalogue. */
export const PathInput = createPattern(PathInputView)
