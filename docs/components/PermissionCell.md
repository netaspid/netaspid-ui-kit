# PermissionCell

Use the Toggle component. Pass label as shown below. The package exports PermissionCellProps for the full input and callback types.

```tsx
import { PermissionCell } from 'netaspid-ui-kit'


export const example = <PermissionCell label="Project" />
```

## Props in 1.0

| Prop | Presence | Type |
| --- | --- | --- |
| `label` | Required | `string` |
| `disabled` | Optional | `boolean` |
| `icon` | Optional | `ReactNode` |
| `variant` | Optional | `ButtonVariant` |
| `value` | Optional | `boolean` |
| `defaultValue` | Optional | `boolean` |
| `onChange` | Optional | `((next: boolean) => void)` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
