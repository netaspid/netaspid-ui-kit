import { createPattern } from './patterns/Pattern'
import { TokenFieldView } from './patterns/views/TokenField'

export type { TokenFieldProps } from './patterns/views/TokenField'

/** Value line. */
export const TokenField = createPattern(TokenFieldView)
