import { createPattern } from './patterns/Pattern'
import { SignInPageView } from './patterns/views/SignInPage'

export type { SignInPageProps } from './patterns/views/SignInPage'

/** Entrance to the annex. */
export const SignInPage = createPattern(SignInPageView)
