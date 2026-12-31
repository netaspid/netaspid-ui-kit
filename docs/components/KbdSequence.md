# KbdSequence

Key sequences. Use Keys with the parameters below. Supply application data and handle the typed callback shown by KbdSequenceProps.

```tsx
import { KbdSequence } from 'netaspid-ui-kit'


export const example = <KbdSequence label="Project" keys={["Ctrl","K"]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `keys` | Required | `readonly string[]` |

Removed from this component in 1.0 — `initialState`, `onChange`, `onAction`, `options`.

[Migration guide](../migration.md)
