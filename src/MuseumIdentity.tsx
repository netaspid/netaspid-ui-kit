import { createPattern } from './patterns/Pattern'
import { MuseumIdentityView } from './patterns/views/MuseumIdentity'

export type { MuseumIdentityProps } from './patterns/views/MuseumIdentity'

/** Item details / Museum funds. */
export const MuseumIdentity = createPattern(MuseumIdentityView)
