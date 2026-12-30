import { createPattern } from './patterns/Pattern'
import { ContactConsentView } from './patterns/views/ContactConsent'

export type { ContactConsentProps } from './patterns/views/ContactConsent'

/** Customer consent. */
export const ContactConsent = createPattern(ContactConsentView)
