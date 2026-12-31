# RepeaterField

Repeatable fields. Use Repeater with the parameters below. Supply application data and handle the typed callback shown by RepeaterFieldProps.

```tsx
import { RepeaterField } from 'netaspid-ui-kit'


export const example = <RepeaterField label="Project" defaultValue={["North"]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `readonly string[]` |
| `defaultValue` | Optional | `readonly string[]` |
| `onChange` | Optional | `((next: readonly string[]) => void)` |
| `label` | Required | `string` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
