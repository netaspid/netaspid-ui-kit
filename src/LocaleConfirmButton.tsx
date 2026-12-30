import { createPattern } from './patterns/Pattern'
import { LocaleConfirmButtonView } from './patterns/views/LocaleConfirmButton'

export type { LocaleConfirmButtonProps } from './patterns/views/LocaleConfirmButton'

/** Confirmation / Translations. */
export const LocaleConfirmButton = createPattern(LocaleConfirmButtonView)
