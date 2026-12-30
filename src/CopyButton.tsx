import { createPattern } from './patterns/Pattern'
import { CopyButtonView } from './patterns/views/CopyButton'

export type { CopyButtonProps } from './patterns/views/CopyButton'

/** Copying the value. */
export const CopyButton = createPattern(CopyButtonView)
