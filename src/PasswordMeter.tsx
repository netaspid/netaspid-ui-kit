import { createPattern } from './patterns/Pattern'
import { PasswordMeterView } from './patterns/views/PasswordMeter'

export type { PasswordMeterProps } from './patterns/views/PasswordMeter'

/** Password filling scale. */
export const PasswordMeter = createPattern(PasswordMeterView)
