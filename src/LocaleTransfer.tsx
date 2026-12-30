import { createPattern } from './patterns/Pattern'
import { LocaleTransferView } from './patterns/views/LocaleTransfer'

export type { LocaleTransferProps } from './patterns/views/LocaleTransfer'

/** Ownership transfer / Translations. */
export const LocaleTransfer = createPattern(LocaleTransferView)
