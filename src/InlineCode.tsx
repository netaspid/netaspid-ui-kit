import { createPattern } from './patterns/Pattern'
import { InlineCodeView } from './patterns/views/InlineCode'

export type { InlineCodeProps } from './patterns/views/InlineCode'

/** Fragment of the team. */
export const InlineCode = createPattern(InlineCodeView)
