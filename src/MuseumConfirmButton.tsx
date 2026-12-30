import { createPattern } from './patterns/Pattern'
import { MuseumConfirmButtonView } from './patterns/views/MuseumConfirmButton'

export type { MuseumConfirmButtonProps } from './patterns/views/MuseumConfirmButton'

/** Confirmation / Museum funds. */
export const MuseumConfirmButton = createPattern(MuseumConfirmButtonView)
