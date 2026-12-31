# AccessMatrix

Pass roles, permissions as shown below. The package exports AccessMatrixProps for the full input and callback types.

```tsx
import { AccessMatrix } from 'netaspid-ui-kit'


export const example = <AccessMatrix roles={["Editor"]} permissions={["Save"]} />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `value` | Optional | `readonly Assignment[]` |
| `defaultValue` | Optional | `readonly Assignment[]` |
| `onChange` | Optional | `((next: readonly Assignment[]) => void)` |
| `roles` | Required | `readonly string[]` |
| `permissions` | Required | `readonly string[]` |

Removed from this component in 1.0 — `initialState`, `onAction`.

[Migration guide](../migration.md)
