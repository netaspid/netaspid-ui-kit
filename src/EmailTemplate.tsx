import { createPattern } from './patterns/Pattern'
import { EmailTemplateView } from './patterns/views/EmailTemplate'

export type { EmailTemplateProps } from './patterns/views/EmailTemplate'

/** Letter patterns. */
export const EmailTemplate = createPattern(EmailTemplateView)
