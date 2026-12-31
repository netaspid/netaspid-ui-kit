# InlineCode

Fragment of the team. Use Copy with the parameters below. Supply application data and handle the typed callback shown by InlineCodeProps.

```tsx
import { InlineCode } from 'netaspid-ui-kit'


export const example = <InlineCode label="Project" text="notes" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `text` | Required | `string` |
| `onCopy` | Optional | `((text: string) => Promise<void>)` |

Removed from this component in 1.0 — `initialState`, `onChange`, `onAction`.

[Migration guide](../migration.md)
