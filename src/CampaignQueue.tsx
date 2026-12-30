import { createPattern } from './patterns/Pattern'
import { CampaignQueueView } from './patterns/views/CampaignQueue'

export type { CampaignQueueProps } from './patterns/views/CampaignQueue'

/** Newsletters. */
export const CampaignQueue = createPattern(CampaignQueueView)
