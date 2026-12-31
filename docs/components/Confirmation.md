# Confirmation

Confirmation. Use Confirm with the parameters below. Supply application data and handle the typed callback shown by ConfirmationProps.

```tsx
import { Confirmation } from 'netaspid-ui-kit'


export const example = <Confirmation label="Project" />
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
