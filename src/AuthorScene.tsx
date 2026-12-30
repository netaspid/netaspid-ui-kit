import { createPattern } from './patterns/Pattern'
import { AuthorSceneView } from './patterns/views/AuthorScene'

export type { AuthorSceneProps } from './patterns/views/AuthorScene'

/** Verification of the manuscript. */
export const AuthorScene = createPattern(AuthorSceneView)
