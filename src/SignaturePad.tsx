import { createPattern } from './patterns/Pattern'
import { SignaturePadView } from './patterns/views/SignaturePad'

export type { SignaturePadProps } from './patterns/views/SignaturePad'

/** Signed by hand. */
export const SignaturePad = createPattern(SignaturePadView)
