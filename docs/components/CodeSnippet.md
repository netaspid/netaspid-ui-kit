# CodeSnippet

Copying the code. Use Copy with the parameters below. Supply application data and handle the typed callback shown by CodeSnippetProps.

```tsx
import { CodeSnippet } from 'netaspid-ui-kit'


export const example = <CodeSnippet label="Project" text="notes" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `text` | Required | `string` |
| `onCopy` | Optional | `((text: string) => Promise<void>)` |

Removed from this component in 1.0 — `initialState`, `onChange`, `onAction`.

[Migration guide](../migration.md)
