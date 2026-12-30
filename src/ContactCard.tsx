import { createPattern } from './patterns/Pattern'
import { ContactCardView } from './patterns/views/ContactCard'

export type { ContactCardProps } from './patterns/views/ContactCard'

/** Customer contact. */
export const ContactCard = createPattern(ContactCardView)
