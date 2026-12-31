# NameFields

Field of name. Use Repeater with the parameters below. Supply application data and handle the typed callback shown by NameFieldsProps.

```tsx
import { NameFields } from 'netaspid-ui-kit'


export const example = <NameFields label="Project" defaultValue={["North"]} />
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
