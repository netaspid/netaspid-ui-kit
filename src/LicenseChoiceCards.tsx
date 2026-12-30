import { createPattern } from './patterns/Pattern'
import { LicenseChoiceCardsView } from './patterns/views/LicenseChoiceCards'

export type { LicenseChoiceCardsProps } from './patterns/views/LicenseChoiceCards'

/** Regime / Subscriptions and licences. */
export const LicenseChoiceCards = createPattern(LicenseChoiceCardsView)
