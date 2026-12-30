import { createPattern } from './patterns/Pattern'
import { WaterIdentityView } from './patterns/views/WaterIdentity'

export type { WaterIdentityProps } from './patterns/views/WaterIdentity'

/** Item details / Water supply. */
export const WaterIdentity = createPattern(WaterIdentityView)
