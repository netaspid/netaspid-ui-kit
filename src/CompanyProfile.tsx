import { createPattern } from './patterns/Pattern'
import { CompanyProfileView } from './patterns/views/CompanyProfile'

export type { CompanyProfileProps } from './patterns/views/CompanyProfile'

/** Company profile. */
export const CompanyProfile = createPattern(CompanyProfileView)
