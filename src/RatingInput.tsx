import { createPattern } from './patterns/Pattern'
import { RatingInputView } from './patterns/views/RatingInput'

export type { RatingInputProps } from './patterns/views/RatingInput'

/** Estimation by stars. */
export const RatingInput = createPattern(RatingInputView)
