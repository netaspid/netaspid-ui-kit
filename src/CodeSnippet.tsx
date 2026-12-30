import { createPattern } from './patterns/Pattern'
import { CodeSnippetView } from './patterns/views/CodeSnippet'

export type { CodeSnippetProps } from './patterns/views/CodeSnippet'

/** Copying the code. */
export const CodeSnippet = createPattern(CodeSnippetView)
