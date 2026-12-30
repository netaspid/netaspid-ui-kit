import { createPattern } from './patterns/Pattern'
import { LoyaltyWalletView } from './patterns/views/LoyaltyWallet'

export type { LoyaltyWalletProps } from './patterns/views/LoyaltyWallet'

/** Bonus bill. */
export const LoyaltyWallet = createPattern(LoyaltyWalletView)
