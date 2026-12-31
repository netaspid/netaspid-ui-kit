# PullQuote

Highlighted quote. Use Quote with the parameters below. Supply application data and handle the typed callback shown by PullQuoteProps.

```tsx
import { PullQuote } from 'netaspid-ui-kit'


export const example = <PullQuote label="Project" children="Heading text" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `boolean` |
| `defaultValue` | Optional | `boolean` |
| `onChange` | Optional | `((next: boolean) => void)` |
| `label` | Required | `string` |
| `children` | Required | `ReactNode` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
