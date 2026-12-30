import { createPattern } from './patterns/Pattern'
import { SampleTextView } from './patterns/views/SampleText'

export type { SampleTextProps } from './patterns/views/SampleText'

/** Saturation of the text. */
export const SampleText = createPattern(SampleTextView)
