# NotificationCenter

Use the Notice component. Pass label as shown below. The package exports NotificationCenterProps for the full input and callback types.

```tsx
import { NotificationCenter } from 'netaspid-ui-kit'


export const example = <NotificationCenter label="Project" />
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
| `children` | Optional | `ReactNode` |

Removed from this component in 1.0 — `onAction`.

[Migration guide](../migration.md)
