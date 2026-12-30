import { createPattern } from './patterns/Pattern'
import { TextButtonView } from './patterns/views/TextButton'

export type { TextButtonProps } from './patterns/views/TextButton'

/** Text button. */
export const TextButton = createPattern(TextButtonView)
