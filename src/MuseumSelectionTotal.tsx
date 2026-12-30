import { createPattern } from './patterns/Pattern'
import { MuseumSelectionTotalView } from './patterns/views/MuseumSelectionTotal'

export type { MuseumSelectionTotalProps } from './patterns/views/MuseumSelectionTotal'

/** Selection total / Museum funds. */
export const MuseumSelectionTotal = createPattern(MuseumSelectionTotalView)
