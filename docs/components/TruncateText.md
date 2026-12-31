# TruncateText

Consolidated text. Use Quote with the parameters below. Supply application data and handle the typed callback shown by TruncateTextProps.

```tsx
import { TruncateText } from 'netaspid-ui-kit'


export const example = <TruncateText label="Project" children="Heading text" />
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
