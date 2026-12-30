import { createPattern } from './patterns/Pattern'
import { MuseumStatusActionView } from './patterns/views/MuseumStatusAction'

export type { MuseumStatusActionProps } from './patterns/views/MuseumStatusAction'

/** Status action / Museum funds. */
export const MuseumStatusAction = createPattern(MuseumStatusActionView)
