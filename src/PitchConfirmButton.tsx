import { createPattern } from './patterns/Pattern'
import { PitchConfirmButtonView } from './patterns/views/PitchConfirmButton'

export type { PitchConfirmButtonProps } from './patterns/views/PitchConfirmButton'

/** Confirmation / Advertising agency. */
export const PitchConfirmButton = createPattern(PitchConfirmButtonView)
