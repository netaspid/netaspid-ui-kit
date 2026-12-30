import { createPattern } from './patterns/Pattern'
import { UrlInputView } from './patterns/views/UrlInput'

export type { UrlInputProps } from './patterns/views/UrlInput'

/** Page address. */
export const UrlInput = createPattern(UrlInputView)
