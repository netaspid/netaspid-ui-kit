import { createPattern } from './patterns/Pattern'
import { WizardRailView } from './patterns/views/WizardRail'

export type { WizardRailProps } from './patterns/views/WizardRail'

/** Navigation of the master. */
export const WizardRail = createPattern(WizardRailView)
