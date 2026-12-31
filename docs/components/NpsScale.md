# NpsScale

Scale of recommendation. Supply application data and handle the typed callback shown by NpsScaleProps.

```tsx
import { NpsScale } from 'netaspid-ui-kit'


export const example = <NpsScale label="Project" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `number` |
| `defaultValue` | Optional | `number` |
| `onChange` | Optional | `((next: number) => void)` |
| `label` | Required | `string` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
