import { createPattern } from './patterns/Pattern'
import { AccountSceneView } from './patterns/views/AccountScene'

export type { AccountSceneProps } from './patterns/views/AccountScene'

/** Set limits. */
export const AccountScene = createPattern(AccountSceneView)
