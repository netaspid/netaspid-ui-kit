import { createPattern } from './patterns/Pattern'
import { StatusBannerView } from './patterns/views/StatusBanner'

export type { StatusBannerProps } from './patterns/views/StatusBanner'

/** Status of service. */
export const StatusBanner = createPattern(StatusBannerView)
