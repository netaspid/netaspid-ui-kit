import { createPattern } from './patterns/Pattern'
import { AuthorConfirmButtonView } from './patterns/views/AuthorConfirmButton'

export type { AuthorConfirmButtonProps } from './patterns/views/AuthorConfirmButton'

/** Confirmation / Publisher. */
export const AuthorConfirmButton = createPattern(AuthorConfirmButtonView)
