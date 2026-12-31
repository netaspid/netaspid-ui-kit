# Keycap

Keyboard. Use Keys with the parameters below. Supply application data and handle the typed callback shown by KeycapProps.

```tsx
import { Keycap } from 'netaspid-ui-kit'


export const example = <Keycap label="Project" keys={["Ctrl","K"]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `keys` | Required | `readonly string[]` |

Removed from this component in 1.0 — `initialState`, `onChange`, `onAction`, `options`.

[Migration guide](../migration.md)
