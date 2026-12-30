import { createPattern } from './patterns/Pattern'
import { SocialLinksView } from './patterns/views/SocialLinks'

export type { SocialLinksProps } from './patterns/views/SocialLinks'

/** Social references. */
export const SocialLinks = createPattern(SocialLinksView)
